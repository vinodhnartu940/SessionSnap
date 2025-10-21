import React from "react";
import pricingImg from "../assets/pricing.svg"; // Add your own image

export default function Pricing() {
  return (
    <div className="page pricing-page">
      <h2>Pricing Plans</h2>
      <img src={pricingImg} alt="Pricing" className="page-img" />
      <p>
        Simple and transparent pricing. Choose a plan that fits your needs and
        scale as you grow.
      </p>

      <div className="pricing-table">
        <div className="plan">
          <h3>Free</h3>
          <p className="price">$0/mo</p>
          <ul>
            <li>Up to 3 session replays</li>
            <li>Basic dashboard</li>
            <li>Email support</li>
          </ul>
          <button>Get Started</button>
        </div>

        <div className="plan">
          <h3>Pro</h3>
          <p className="price">$29/mo</p>
          <ul>
            <li>Unlimited sessions</li>
            <li>Advanced analytics</li>
            <li>Email + Chat support</li>
          </ul>
          <button>Start Free Trial</button>
        </div>

        <div className="plan">
          <h3>Enterprise</h3>
          <p className="price">Custom</p>
          <ul>
            <li>Unlimited everything</li>
            <li>Dedicated success manager</li>
            <li>SLAs & onboarding support</li>
          </ul>
          <button>Contact Sales</button>
        </div>
      </div>
    </div>
  );
}
