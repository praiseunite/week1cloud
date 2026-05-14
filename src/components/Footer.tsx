import React from 'react';
import Link from 'next/link';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="logo">
              <span className="logo-text">Propellant</span>
              <span className="logo-dot">.</span>
            </Link>
            <p className="footer-tagline">
              The modern HR platform for high-growth global teams.
            </p>
            <div className="social-links">
              {['Twitter', 'LinkedIn', 'Github'].map(s => (
                <a key={s} href={`#${s}`} className="social-link">{s}</a>
              ))}
            </div>
          </div>
          
          <div className="footer-links-group">
            <h4 className="footer-title">Platform</h4>
            <ul className="footer-links">
              <li><Link href="/payroll">Payroll</Link></li>
              <li><Link href="/compliance">Compliance</Link></li>
              <li><Link href="/talent">Talent</Link></li>
              <li><Link href="/benefits">Benefits</Link></li>
            </ul>
          </div>
          
          <div className="footer-links-group">
            <h4 className="footer-title">Company</h4>
            <ul className="footer-links">
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/careers">Careers</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          
          <div className="footer-links-group">
            <h4 className="footer-title">Legal</h4>
            <ul className="footer-links">
              <li><Link href="/privacy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms of Service</Link></li>
              <li><Link href="/security">Security</Link></li>
              <li><Link href="/cookies">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© 2026 Propellant Technologies Inc. All rights reserved.</p>
          <div className="footer-status">
            <span className="status-dot"></span>
            System Operational
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
