
import React from "react";
import "./Pricing.css";

function Pricing() {
  return (
    <section className="pricing-section" id="pricing">
      <div className="pricing-container">
        <div className="pricing-text">
          <h2>Unbeatable pricing</h2>
          <p>
            We believe in transparent and affordable pricing.
            Start investing with zero account opening charges
            and zero maintenance charges for eligible accounts.
          </p>
          <a href="https://zerodha.com/pricing/" target="_blank" rel="noreferrer">
            View pricing →
          </a>
        </div>

        <div className="pricing-cards">
          <div className="pricing-card">
            <h3>₹0</h3>
            <p>Equity delivery</p>
          </div>

          <div className="pricing-card">
            <h3>₹20</h3>
            <p>Intraday and F&O</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
