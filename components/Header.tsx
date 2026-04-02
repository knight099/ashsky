"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function Header() {
  const pathname = usePathname();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Helper to determine if a path is active
  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return "active";
    if (path !== "/" && pathname?.startsWith(path)) return "active";
    return "";
  };

  const toggleMobileNav = () => setMobileNavOpen(!mobileNavOpen);
  const closeMobileNav = () => {
    setMobileNavOpen(false);
    setMobileDropdownOpen(false);
  };

  const isHeroPage = pathname === '/' || pathname === '/about' || pathname === '/manufacturing';
  const headerClass = `header ${isHeroPage && !scrolled ? 'transparent' : ''}`;

  return (
    <>
      <header className={headerClass} id="site-header">
        <div className="header-inner">
          <Link href="/" className="logo">
            <img src="/assets/images/logo.png" alt="ASHSKY CHEM INDIA PVT LTD" />
          </Link>
          <nav className="nav" style={{ marginLeft: 'auto' }}>
            <Link href="/about" className={isActive("/about")}>About</Link>
            <Link href="/manufacturing" className={isActive("/manufacturing")}>Manufacturing</Link>
            <Link href="/services" className={isActive("/services")}>Services</Link>
            <div className="nav-dropdown">
              <span className={isActive("/products")}>Products</span>
              <div className="dropdown-menu">
                <Link href="/services#biochemistry-reagents">Biochemistry Reagents</Link>
                <Link href="/hematology-analyzer">Hematology Analyzer</Link>
                <Link href="/biochemistry-analyzer">Biochemistry Analyzer</Link>
                <Link href="/hematology-reagents">Hematology Reagents</Link>
              </div>
            </div>
            <Link href="/contact" className={isActive("/contact")}>Contact</Link>
            <Link href="/store" className={isActive("/store")}>Store</Link>
            <Link href="/documents" className={isActive("/documents")}>Documents</Link>
            <Link href="/blog" className={isActive("/blog")}>Blog</Link>
          </nav>
          
          {pathname === '/store' && (
            <div className="cart-icon" onClick={() => { if(typeof window !== 'undefined' && (window as any).openCartDrawer) (window as any).openCartDrawer(); }} title="Shopping Cart" style={{ marginLeft: '16px' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>
              <span className="cart-badge" style={{display: 'none'}}>0</span>
            </div>
          )}

          <button className={`hamburger ${mobileNavOpen ? 'active' : ''}`} onClick={toggleMobileNav} aria-label="Menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>

      {/* Mobile Nav */}
      <div className={`mobile-overlay ${mobileNavOpen ? 'open' : ''}`} id="mobile-overlay" onClick={closeMobileNav}></div>
      <div className={`mobile-nav ${mobileNavOpen ? 'open' : ''}`} id="mobile-nav">
        <button className="mobile-close" onClick={closeMobileNav}>&times;</button>
        <Link href="/about" onClick={closeMobileNav}>About</Link>
        <Link href="/manufacturing" onClick={closeMobileNav}>Manufacturing</Link>
        <Link href="/services" onClick={closeMobileNav}>Services</Link>
        <div className="dropdown-label" onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}>
          Products <span>&#9662;</span>
        </div>
        <div className={`mobile-dropdown ${mobileDropdownOpen ? 'open' : ''}`}>
          <Link href="/services#biochemistry-reagents" onClick={closeMobileNav}>Biochemistry Reagents</Link>
          <Link href="/hematology-analyzer" onClick={closeMobileNav}>Hematology Analyzer</Link>
          <Link href="/biochemistry-analyzer" onClick={closeMobileNav}>Biochemistry Analyzer</Link>
          <Link href="/hematology-reagents" onClick={closeMobileNav}>Hematology Reagents</Link>
        </div>
        <Link href="/contact" onClick={closeMobileNav}>Contact</Link>
        <Link href="/store" onClick={closeMobileNav}>Store</Link>
        <Link href="/documents" onClick={closeMobileNav}>Documents</Link>
        <Link href="/blog" onClick={closeMobileNav}>Blog</Link>
      </div>
    </>
  );
}
