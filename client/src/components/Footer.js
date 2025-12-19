import React from "react";

import '../styles/footer.css';
export default function Footer() {
  return (
    <footer>
      <div className="footer-container">
        
        {/* Company Info */}
        <div className="footer-col">
          <h2>Velavaa Medical</h2>
          <p>
            Trusted medical products delivered to your doorstep with care and reliability.
          </p>
        </div>

        {/* Shop Details */}
        <div className="footer-col">
          <h3>Shop</h3>
          <ul>
            <li><a href="/">Medicines</a></li>
            <li><a href="/">Health Devices</a></li>
            <li><a href="/">Wellness Products</a></li>
            <li><a href="/">Personal Care</a></li>
          </ul>
        </div>

       
        

        {/* Contact */}
        <div className="footer-col">
          <h3>Get in Touch</h3>
          <p>📍 123 Main Street, Chennai</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ support@velavaamedical.com</p>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        © {new Date().getFullYear()} Velavaa Medical. All Rights Reserved.
      </div>
    </footer>
  );
}
