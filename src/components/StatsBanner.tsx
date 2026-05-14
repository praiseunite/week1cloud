import React from 'react';
import './StatsBanner.css';

const StatsBanner = () => {
  const stats = [
    { label: 'Global Customers', value: '2,500+' },
    { label: 'Payroll Processed', value: '$10B+' },
    { label: 'Uptime Guarantee', value: '99.99%' },
    { label: 'Support Response', value: '< 5 min' },
  ];

  return (
    <div className="stats-banner">
      <div className="container stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-item">
            <h3 className="stat-value text-blue-gradient">{stat.value}</h3>
            <p className="stat-label">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsBanner;
