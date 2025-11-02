async function convertCurrency() {
    const amount = document.getElementById('amount').value;
    const fromCurrency = document.getElementById('fromCurrency').value;
    const toCurrency = document.getElementById('toCurrency').value;

    const apiKey = 'aee08a975e75d101fd0a2b3d'; // Replace with your API key
    const url = `https://v6.exchangerate-api.com/v6/${apiKey}/latest/${fromCurrency}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.result === 'success') {
        const exchangeRate = data.conversion_rates[toCurrency];
        const convertedAmount = amount * exchangeRate;
        document.getElementById('result').textContent = `Converted Amount: ${convertedAmount.toFixed(2)} ${toCurrency}`;
    } else {
        document.getElementById('result').textContent = 'Error fetching exchange rate';
    }
}
