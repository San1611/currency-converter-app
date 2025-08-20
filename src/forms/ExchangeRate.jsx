import React, { useState, useEffect } from "react";
import CountryDropdown from "../components/CountryDropdown";
import { countryList } from "../assets/countryList";

const ExchangeRate = () => {
  const BASE_URL = "https://latest.currency-api.pages.dev/v1/currencies/";

  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [exchangeMsg, setExchangeMsg] = useState("");

  const getFlagUrl = (currency) => {
    const countryCode = countryList[currency];
    return `https://flagsapi.com/${countryCode}/shiny/64.png`;
  };

  // Fetch exchange rate
  const updateExchangeRate = async () => {
    const amtVal = amount < 1 ? 1 : amount;
    setAmount(amtVal);

    const URL = `${BASE_URL}/${fromCurrency.toLowerCase()}.json`;
    const response = await fetch(URL);
    const data = await response.json();
    const rate = data[fromCurrency.toLowerCase()][toCurrency.toLowerCase()];
    const finalAmt = (rate * amtVal).toFixed(2);

    setExchangeMsg(`${amtVal} ${fromCurrency} = ${finalAmt} ${toCurrency}`);
  };

  // Update on page load
  useEffect(() => {
    updateExchangeRate();
  }, [fromCurrency, toCurrency]);

  return (
    <div className="container">
      <h2>Currency Converter</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          updateExchangeRate();
        }}
      >
        <div className="amount">
          <p>Enter amount</p>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            min="1"
          />
        </div>
        <div className="dropdown">
          <div className="From">
            <p>From:</p>
            <div className="select-container">
              <img src={getFlagUrl(fromCurrency)} alt="flag" />
              <select
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value)}
              >
                <CountryDropdown />
              </select>
            </div>
          </div>

          <div className="icon">&#8644;</div>

          <div className="To">
            <p>To:</p>
            <div className="select-container">
              <img src={getFlagUrl(toCurrency)} alt="flag" />
              <select
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value)}
              >
                <CountryDropdown />
              </select>
            </div>
          </div>
        </div>
        <div className="msg">{exchangeMsg}</div>
        <button>Submit</button>
      </form>
    </div>
  );
};

export default ExchangeRate;
