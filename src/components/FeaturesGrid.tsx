import React from 'react';
import './FeaturesGrid.css';

const FeaturesGrid = () => {
  const features = [
    {
      title: 'Global Payroll',
      description: 'Process payroll in 150+ currencies with automated tax compliance and direct deposits.',
      icon: '💳'
    },
    {
      title: 'Compliance Engine',
      description: 'Stay ahead of local labor laws with our AI-driven compliance monitoring system.',
      icon: '⚖️'
    },
    {
      title: 'Talent Management',
      description: 'From onboarding to performance reviews, manage the entire employee lifecycle.',
      icon: '👤'
    },
    {
      title: 'Benefits & Perks',
      description: 'Offer localized health insurance, retirement plans, and custom perks globally.',
      icon: '🎁'
    },
    {
      title: 'Analytics Dashboard',
      description: 'Real-time insights into your workforce costs, turnover, and growth trends.',
      icon: '📊'
    },
    {
      title: 'API Integration',
      description: 'Connect Propellant with your existing stack using our robust, secure API.',
      icon: '🔌'
    }
  ];

  return (
    <section className="features section-padding">
      <div className="container">
        <div className="section-header">
          <h2 className="text-gradient">Engineered for Modern Teams</h2>
          <p>The tools you need to build, scale, and manage a global workforce without the overhead.</p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
