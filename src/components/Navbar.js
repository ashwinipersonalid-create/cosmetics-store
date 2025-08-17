import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleDropdownClick = () => {
    setDropdownOpen((prev) => !prev);
  };

  return (
    <header>
      {/* Topbar */}
      <div className="topbar">
        <span>📞 +91 98765 43210</span>
        <span>✉️ ashwinirithika06@gmail.com</span>
      </div>

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">GlowBeauty</h2>

        {/* Mobile toggle */}
        <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </div>

        {/* Links */}
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li>
            <Link to="/">
              <button className="nav-btn home-btn">Home</button>
            </Link>
          </li>
          <li>
            <Link to="/about">
              <button className="nav-btn about-btn">About</button>
            </Link>
          </li>

          {/* Dropdown Products */}
          <li
            className="dropdown"
            onClick={handleDropdownClick}
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button className="nav-btn products-btn">Products ▾</button>
            {dropdownOpen && (
              <ul className="dropdown-menu">
                <li><Link to="/products/skincare">Skincare</Link></li>
                <li><Link to="/products/makeup">Makeup</Link></li>
                <li><Link to="/products/haircare">Haircare</Link></li>
              </ul>
            )}
          </li>

          <li>
            <Link to="/testimonials">
              <button className="nav-btn testimonial-btn">Testimonials</button>
            </Link>
          </li>
          <li>
            <Link to="/contact">
              <button className="nav-btn contact-btn">Contact</button>
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;


        