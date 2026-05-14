import React from 'react';
import Link from 'next/link';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <Link href="/" className="logo">
          <span className="logo-text">Propellant</span>
          <span className="logo-dot">.</span>
        </Link>
        
        <ul className="nav-links">
          <li><Link href="/solutions">Solutions</Link></li>
          <li><Link href="/features">Features</Link></li>
          <li><Link href="/pricing">Pricing</Link></li>
          <li><Link href="/about">About</Link></li>
        </ul>
        
        <div className="nav-actions">
          <Link href="/login" className="btn btn-text">Login</Link>
          <Link href="/signup" className="btn btn-primary">Get Started</Link>
        </div>
        
        <button className="mobile-menu-toggle">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
