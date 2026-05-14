import React from 'react';
import './ValueProp.css';

const ValueProp = () => {
  return (
    <section className="value-prop section-padding">
      <div className="container">
        <div className="value-grid">
          <div className="value-card talent">
            <h3 className="value-title">For Talent</h3>
            <p className="value-description">
              Get paid in any currency, manage your benefits, and track your 
              career growth in one place.
            </p>
            <ul className="value-list">
              <li>Multi-currency wallets</li>
              <li>Localized health benefits</li>
              <li>Automated tax filing</li>
            </ul>
            <button className="btn btn-outline">Join as Talent</button>
          </div>
          
          <div className="value-card organization">
            <h3 className="value-title">For Organizations</h3>
            <p className="value-description">
              Hire globally with confidence. We handle the complexity of 
              compliance, payroll, and onboarding.
            </p>
            <ul className="value-list">
              <li>150+ countries supported</li>
              <li>Entity management</li>
              <li>Global compliance engine</li>
            </ul>
            <button className="btn btn-primary">Scale Your Company</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueProp;
