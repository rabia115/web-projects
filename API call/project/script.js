const amountInput = document.getElementById("amountInput");
const conversionResult = document.getElementById("conversionResult");
const fromCurrencyDropdown = document.getElementById("fromCurrencyDropdown");
const toCurrencyDropdown = document.getElementById("toCurrencyDropdown");
const convertButton = document.getElementById("convertButton");


const currencyData = {
  usd: { country: "United States", flagCode: "us" },
  pkr: { country: "Pakistan", flagCode: "pk" },
  eur: { country: "European Union", flagCode: "eu" },
  gbp: { country: "United Kingdom", flagCode: "gb" },
  inr: { country: "India", flagCode: "in" },
  aud: { country: "Australia", flagCode: "au" },
  cad: { country: "Canada", flagCode: "ca" },
  jpy: { country: "Japan", flagCode: "jp" },
  cny: { country: "China", flagCode: "cn" },
};

function createCurrencyDropdown(container, defaultCurrencyCode) {
  const selectedOption = document.createElement("div");
  selectedOption.classList.add("selected-option");

  const flagImage = document.createElement("img");
  flagImage.src = `https://flagcdn.com/24x18/${currencyData[defaultCurrencyCode].flagCode}.png`;

  const textLabel = document.createElement("span");
  textLabel.textContent = `${currencyData[defaultCurrencyCode].country} (${defaultCurrencyCode.toUpperCase()})`;

  selectedOption.appendChild(flagImage);
  selectedOption.appendChild(textLabel);
  container.appendChild(selectedOption);

  const optionsContainer = document.createElement("div");
  optionsContainer.classList.add("dropdown-options");

  Object.keys(currencyData).forEach(currencyCode => {
    const optionElement = document.createElement("div");
    optionElement.classList.add("dropdown-option");
    optionElement.innerHTML = `
      <img src="https://flagcdn.com/24x18/${currencyData[currencyCode].flagCode}.png">
      <span>${currencyData[currencyCode].country} (${currencyCode.toUpperCase()})</span>
    `;

    optionElement.addEventListener("click", () => {
      flagImage.src = `https://flagcdn.com/24x18/${currencyData[currencyCode].flagCode}.png`;
      textLabel.textContent = `${currencyData[currencyCode].country} (${currencyCode.toUpperCase()})`;
      container.dataset.value = currencyCode;
      optionsContainer.classList.remove("show");
    });

    optionsContainer.appendChild(optionElement);
  });

  container.appendChild(optionsContainer);

  selectedOption.addEventListener("click", () => {
    optionsContainer.classList.toggle("show");
  });

  container.dataset.value = defaultCurrencyCode;
}

createCurrencyDropdown(fromCurrencyDropdown, "usd");
createCurrencyDropdown(toCurrencyDropdown, "pkr");

async function fetchAndConvertCurrency() {
  const fromCurrency = fromCurrencyDropdown.dataset.value;
  const toCurrency = toCurrencyDropdown.dataset.value;
  const amount = amountInput.value;

  if (amount === "" || amount <= 0) {
    conversionResult.textContent = "⚠️ Please enter a valid amount!";
    return;
  }

  const apiUrl = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromCurrency}.json`;

  try {
    const response = await fetch(apiUrl);
    const data = await response.json();
    const exchangeRate = data[fromCurrency][toCurrency];

    if (!exchangeRate) {
      conversionResult.textContent = "⚠️ Conversion rate not available!";
      return;
    }

    const convertedValue = (amount * exchangeRate).toFixed(2);
    conversionResult.textContent = `${amount} ${fromCurrency.toUpperCase()} = ${convertedValue} ${toCurrency.toUpperCase()}`;
  } catch (error) {
    console.error(error);
    conversionResult.textContent = "❌ Error fetching exchange rates!";
  }
}

convertButton.addEventListener("click", fetchAndConvertCurrency);

window.addEventListener("click", (event) => {
  document.querySelectorAll(".dropdown-options").forEach(optionList => {
    if (!optionList.parentElement.contains(event.target)) {
      optionList.classList.remove("show");
    }
  });
});
