const searchInput = document.querySelector("#recherche-articles");
const categoryFilter = document.querySelector("#filtre-categorie");
const clearFilters = document.querySelector("#effacer-filtres");
const filterPanel = document.querySelector("#filtres-articles");
const resultStatus = document.querySelector("#statut-recherche");
const emptyMessage = document.querySelector("#aucun-resultat");
const articleCards = Array.from(document.querySelectorAll("[data-article-card]"));

if (
  searchInput &&
  categoryFilter &&
  clearFilters &&
  filterPanel &&
  resultStatus &&
  emptyMessage
) {
  const normalize = (value) =>
    value
      .toLocaleLowerCase("fr")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  const updateResults = () => {
    const query = normalize(searchInput.value.trim());
    const category = categoryFilter.value;
    let visibleCount = 0;

    articleCards.forEach((card) => {
      const matchesQuery = normalize(card.textContent).includes(query);
      const matchesCategory =
        category === "tout" || card.dataset.category === category;
      const isVisible = matchesQuery && matchesCategory;

      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    resultStatus.textContent = `${visibleCount} article${
      visibleCount === 1 ? "" : "s"
    } trouvé${visibleCount === 1 ? "" : "s"}.`;
    emptyMessage.hidden = visibleCount !== 0;
  };

  filterPanel.hidden = false;
  searchInput.addEventListener("input", updateResults);
  categoryFilter.addEventListener("change", updateResults);
  clearFilters.addEventListener("click", () => {
    searchInput.value = "";
    categoryFilter.value = "tout";
    updateResults();
    searchInput.focus();
  });

  updateResults();
}
