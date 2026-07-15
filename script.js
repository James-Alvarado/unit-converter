const converterForm = document.getElementById("converter-form");
const distanceInput = document.getElementById("distance-input");
const conversionType = document.getElementById("conversion-type");
const resultValue = document.getElementById("result-value");

const KM_TO_MI = 0.621371;
const MI_TO_KM = 1.60934;

function formatNumber(value) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 3,
  }).format(value);
}

converterForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const enteredValue = Number(distanceInput.value);

  if (distanceInput.value.trim() === "" || Number.isNaN(enteredValue)) {
    resultValue.textContent = "Please enter a valid number.";
    return;
  }

  const isKmToMi = conversionType.value === "km-to-mi";
  const convertedValue = isKmToMi
    ? enteredValue * KM_TO_MI
    : enteredValue * MI_TO_KM;

  const fromUnit = isKmToMi ? "km" : "mi";
  const toUnit = isKmToMi ? "mi" : "km";

  resultValue.textContent = `${formatNumber(enteredValue)} ${fromUnit} = ${formatNumber(
    convertedValue
  )} ${toUnit}`;
});
