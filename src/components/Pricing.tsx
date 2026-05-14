import React from 'react';
import './Pricing.css';

const Pricing = () => {
  const plans = [
    {
      name: 'Starter',
      price: '$49',
      description: 'Perfect for small teams and startups.',
      features: ['Up to 10 employees', 'Local payroll', 'Standard compliance', 'Email support'],
      cta: 'Get Started',
      popular: false
    },
    {
      name: 'Growth',
      price: '$199',
      description: 'Advanced tools for scaling companies.',
      features: ['Unlimited employees', 'Global payroll', 'AI Compliance engine', 'Priority support', 'API Access'],
      cta: 'Try Growth',
      popular: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'Dedicated solutions for global entities.',
      features: ['Multi-entity support', 'Custom integrations', 'Dedicated manager', '24/7 Phone support', 'SLA Guarantee'],
      cta: 'Contact Sales',
      popular: false
    }
  ];

  return (
    <section className="pricing section-padding">
      <div className="container">
        <div className="section-header">
          <h2 className="text-gradient">Simple, Transparent Pricing</h2>
          <p>Choose the plan that fits your current needs and scale as you grow.</p>
        </div>
        
        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div key={index} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
              {plan.popular && <div className="popular-badge">Most Popular</div>}
              <div className="plan-name">{plan.name}</div>
              <div className="plan-price">
                <span className="amount">{plan.price}</span>
                {plan.price !== 'Custom' && <span className="period">/mo</span>}
              </div>
              <p className="plan-description">{plan.description}</p>
              
              <ul className="plan-features">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>✓ {feature}</li>
                ))}
              </ul>
              
              <button className={`btn ${plan.popular ? 'btn-primary' : 'btn-outline'} plan-cta`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
