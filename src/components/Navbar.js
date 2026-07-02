import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="nav w-nav" data-collapse="small" role="banner">
      <div className="nav-container w-container">
        <a className="logo w-inline-block w--current" href="/">
          <img alt="" src="/images/icon-logo.png" />
          <div className="logo-text">Markr</div>
        </a>

        <div className="nav-links-wrapper">
          <nav className={`nav-links w-nav-menu${menuOpen ? " w--open" : ""}`} role="navigation">
            <a className="nav-link w-nav-link" href="#about" onClick={closeMenu}>About</a>
            <a className="nav-link device w-nav-link" href="#about" onClick={closeMenu}>About</a>
            <a className="nav-link w-nav-link" href="#features" onClick={closeMenu}>Features</a>
            <a className="nav-link device w-nav-link" href="#features" onClick={closeMenu}>Features</a>
            <a className="nav-link w-nav-link" href="#for-schools" onClick={closeMenu}>For Schools</a>
            <a className="nav-link device w-nav-link" href="#for-schools" onClick={closeMenu}>For Schools</a>
            <a className="nav-link w-nav-link" href="#faq" onClick={closeMenu}>FAQ</a>
            <a className="nav-link device w-nav-link" href="#faq" onClick={closeMenu}>FAQ</a>
            <a className="nav-link device w-nav-link" href="#subscribe" onClick={closeMenu}>Early access </a>
          </nav>
        </div>

        <a className="nav-cta w-inline-block" href="#subscribe">
          <p className="button-text">Get early access</p>
        </a>

        <div
          className={`nav-menu-button w-nav-button${menuOpen ? " w--open" : ""}`}
          onClick={toggleMenu}
        >
          <img alt="" src="/images/menu.png" />
        </div>
      </div>
    </div>
  );
}
