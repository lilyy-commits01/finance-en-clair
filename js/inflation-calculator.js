const inflationCalculator = document.querySelector("[data-inflation-calculator]");

if (inflationCalculator) {
  const form = inflationCalculator.querySelector("form");
  const amountInput = inflationCalculator.querySelector("#montant-inflation");
  const rateInput = inflationCalculator.querySelector("#taux-inflation");
  const yearsInput = inflationCalculator.querySelector("#duree-inflation");
  const result = inflationCalculator.querySelector("#resultat-inflation");
  const currencyFormatter = new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  });
  const percentFormatter = new Intl.NumberFormat("fr-FR", {
    style: "percent",
    maximumFractionDigits: 2,
  });

  const updateResult = () => {
    if (!form.checkValidity()) {
      result.textContent = "Saisissez des valeurs valides pour afficher l’estimation.";
      return;
    }

    const startingAmount = Number(amountInput.value);
    const annualRate = Number(rateInput.value) / 100;
    const years = Number(yearsInput.value);
    const futureAmount = startingAmount * (1 + annualRate) ** years;
    const cumulativeRate = futureAmount / startingAmount - 1;
    const periodLabel = years === 1 ? "an" : "ans";
    const formattedAmount = currencyFormatter.format(futureAmount);
    const formattedRate = percentFormatter.format(cumulativeRate);

    result.textContent = `Après ${years} ${periodLabel}, le panier coûterait environ ${formattedAmount}. La variation cumulée serait de ${formattedRate}.`;
  };

  form.addEventListener("input", updateResult);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (form.reportValidity()) updateResult();
  });
  form.addEventListener("reset", () => {
    window.setTimeout(updateResult, 0);
  });

  updateResult();
}
