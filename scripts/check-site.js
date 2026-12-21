const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const htmlFiles = [];
const errors = [];

function collectHtml(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      collectHtml(fullPath);
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      htmlFiles.push(fullPath);
    }
  }
}

function getAttributes(html) {
  const attributes = [];
  const pattern = /\b(href|src|id|name|alt)="([^"]*)"/g;
  let match;

  while ((match = pattern.exec(html)) !== null) {
    attributes.push({ name: match[1], value: match[2] });
  }

  return attributes;
}

function hasExactCasePath(targetPath) {
  const relativePath = path.relative(root, targetPath);
  if (!relativePath) return true;

  let currentPath = root;
  for (const segment of relativePath.split(path.sep)) {
    if (!fs.readdirSync(currentPath).includes(segment)) return false;
    currentPath = path.join(currentPath, segment);
  }
  return true;
}

collectHtml(root);
const pageData = new Map();

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const attributes = getAttributes(html);
  const ids = new Set();
  const duplicateIds = new Set();

  for (const attribute of attributes) {
    if (attribute.name === "id" || attribute.name === "name") {
      if (ids.has(attribute.value)) duplicateIds.add(attribute.value);
      ids.add(attribute.value);
    }
  }

  for (const id of duplicateIds) {
    errors.push(`${path.relative(root, file)}: identifiant dupliqué "${id}"`);
  }

  if (!/<html\b[^>]*\blang="[^"]+"/i.test(html)) {
    errors.push(`${path.relative(root, file)}: attribut lang manquant`);
  }
  if (!/<title>[^<]+<\/title>/i.test(html)) {
    errors.push(`${path.relative(root, file)}: titre de page manquant`);
  }
  if ((html.match(/<title\b/gi) || []).length !== 1) {
    errors.push(`${path.relative(root, file)}: la page doit contenir exactement un title`);
  }
  if (!/<meta\b(?=[^>]*\bname="description")(?=[^>]*\bcontent="[^"]+")[^>]*>/i.test(html)) {
    errors.push(`${path.relative(root, file)}: meta description manquante`);
  }
  if (!/<meta\b[^>]*\bname="viewport"[^>]*>/i.test(html)) {
    errors.push(`${path.relative(root, file)}: meta viewport manquante`);
  }
  if (!/<main\b/i.test(html)) {
    errors.push(`${path.relative(root, file)}: élément main manquant`);
  }
  if ((html.match(/<h1\b/gi) || []).length !== 1) {
    errors.push(`${path.relative(root, file)}: la page doit contenir exactement un h1`);
  }

  for (const image of html.matchAll(/<img\b([^>]*)>/gi)) {
    if (!/\balt="/i.test(image[1])) {
      errors.push(`${path.relative(root, file)}: texte alternatif manquant sur une image`);
    }
  }

  pageData.set(file, { html, attributes, ids });
}

for (const [file, data] of pageData) {
  for (const attribute of data.attributes) {
    if (attribute.name !== "href" && attribute.name !== "src") continue;
    const reference = attribute.value;
    if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(reference)) continue;

    const [pathPart = "", fragment = ""] = reference.split("#", 2);
    const cleanPath = pathPart.split("?")[0];
    let targetPath;

    try {
      targetPath = cleanPath
        ? path.resolve(path.dirname(file), decodeURIComponent(cleanPath))
        : file;
    } catch {
      errors.push(`${path.relative(root, file)}: URL locale invalide "${reference}"`);
      continue;
    }

    if (!targetPath.startsWith(`${root}${path.sep}`) && targetPath !== root) {
      errors.push(`${path.relative(root, file)}: lien hors du site "${reference}"`);
      continue;
    }
    if (!fs.existsSync(targetPath) || !fs.statSync(targetPath).isFile()) {
      errors.push(`${path.relative(root, file)}: fichier local introuvable "${reference}"`);
      continue;
    }
    if (!hasExactCasePath(targetPath)) {
      errors.push(`${path.relative(root, file)}: casse du chemin incompatible avec GitHub Pages "${reference}"`);
      continue;
    }
    if (!fragment) continue;

    const targetPage = pageData.get(targetPath);
    if (targetPage && !targetPage.ids.has(decodeURIComponent(fragment))) {
      errors.push(`${path.relative(root, file)}: ancre introuvable "${reference}"`);
    }
  }
}

if (errors.length > 0) {
  console.error(errors.map((error) => `ERREUR: ${error}`).join("\n"));
  process.exitCode = 1;
} else {
  console.log(`OK: ${htmlFiles.length} pages HTML, liens locaux, ancres et repères essentiels.`);
}
