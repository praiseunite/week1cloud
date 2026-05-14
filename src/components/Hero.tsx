import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-content">
        <div className="badge">
          <span className="badge-dot"></span>
          <span>Revolutionizing HR for 2026</span>
        </div>
        
        <h1 className="hero-title text-gradient">
          The <span className="text-blue-gradient">Propellant</span> to <br /> 
          Scale Your Team
        </h1>
        
        <p className="hero-subtitle">
          Experience the most advanced HR platform designed for speed, 
          efficiency, and global compliance. Built for the modern workforce.
        </p>
        
        <div className="hero-actions">
          <button className="btn btn-primary btn-large">Start Free Trial</button>
          <button className="btn btn-outline btn-large">Watch Demo</button>
        </div>
        
        <div className="hero-visual">
          <div className="visual-glow"></div>
          <div className="visual-interface">
            {/* Interface placeholder - would use an image here */}
            <div className="interface-mockup"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
