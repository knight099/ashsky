"use client";

import Link from "next/link";

export default function Products() {
  return (
    <>
      <section style={{ paddingTop: '180px', paddingBottom: '40px', backgroundColor: '#ffffff' }}>
        <div className="container">
          <h1 style={{ fontSize: '4.8rem', fontWeight: 300, color: 'var(--color-primary)', letterSpacing: '-1.5px', maxWidth: '800px', lineHeight: '1.05', marginBottom: '60px' }}>
            Precision Matters
          </h1>
          <div style={{ display: 'flex', gap: '32px', borderBottom: '1px solid #e5e7eb' }}>
            <span style={{ fontSize: '1.05rem', fontWeight: 500, color: 'var(--color-primary)', borderBottom: '2px solid var(--color-primary)', paddingBottom: '12px', marginBottom: '-1px', cursor: 'pointer' }}>Products</span>
            <span style={{ fontSize: '1.05rem', fontWeight: 400, color: 'var(--color-gray)', paddingBottom: '12px', cursor: 'pointer' }}>Categories</span>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Products</span>
            <h2>Precision in Diagnostics</h2>
            <p>Crafting reliable in vitro diagnostic tools that empower healthcare professionals worldwide.</p>
          </div>
          <div className="grid-4">
            <div className="card">
              <img src="/assets/images/albumin-reagent.png" alt="Biochemistry Reagents" className="card-img" />
              <div className="card-body">
                <h3>Biochemistry Reagents</h3>
                <p>Complete range of reagents for semi-automatic biochemistry analyzers.</p>
                <Link href="/services#biochemistry-reagents" className="btn btn-sm btn-outline" style={{ marginTop: '12px' }}>View Details</Link>
              </div>
            </div>
            <div className="card">
              <img src="/assets/images/hematology-analyzer.png" alt="Hematology Analyzer" className="card-img" />
              <div className="card-body">
                <h3>Hematology Analyzer</h3>
                <p>Advanced 3-part and 5-part differential hematology analyzers.</p>
                <Link href="/hematology-analyzer" className="btn btn-sm btn-outline" style={{ marginTop: '12px' }}>View Details</Link>
              </div>
            </div>
            <div className="card">
              <img src="/assets/images/biochem-analyzer-category.png" alt="Biochemistry Analyzer" className="card-img" />
              <div className="card-body">
                <h3>Biochemistry Analyzer</h3>
                <p>Semi-Auto Biochemistry Analyzers (AEROCHEM C-10) for precision diagnostics.</p>
                <Link href="/biochemistry-analyzer" className="btn btn-sm btn-outline" style={{ marginTop: '12px' }}>View Details</Link>
              </div>
            </div>
            <div className="card">
              <img src="/assets/images/hematology-reagents-hero.png" alt="Hematology Reagents" className="card-img" />
              <div className="card-body">
                <h3>Hematology Reagents</h3>
                <p>Diluents, Lyse, Probe Cleaners and hemolytic agents for blood analysis.</p>
                <Link href="/hematology-reagents" className="btn btn-sm btn-outline" style={{ marginTop: '12px' }}>View Details</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Highlights */}
      <section className="section" style={{ background: 'var(--color-gray-light)' }}>
        <div className="container">
          <div className="grid-2">
            <div className="service-highlight" style={{ flexDirection: 'column', textAlign: 'center', padding: '40px' }}>
              <div className="icon" style={{ margin: '0 auto 16px', width: '64px', height: '64px', fontSize: '1.8rem' }}>&#9881;</div>
              <h4>Manufacturing</h4>
              <p>Expert assembly of diagnostic devices ensuring accuracy and consistency in every product.</p>
            </div>
            <div className="service-highlight" style={{ flexDirection: 'column', textAlign: 'center', padding: '40px' }}>
              <div className="icon" style={{ margin: '0 auto 16px', width: '64px', height: '64px', fontSize: '1.8rem' }}>&#9989;</div>
              <h4>Quality</h4>
              <p>Strict testing protocols to guarantee every product meets the highest standards of purity and reliability.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
            <div className="stat-item">
              <h3>150+</h3>
              <p>Customers &amp; Partners</p>
            </div>
            <div className="stat-item">
              <h3>15</h3>
              <p>Years of Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">FAQ</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="faq-item">
              <button 
                className="faq-question" 
                onClick={(e) => {
                  const item = e.currentTarget.parentElement;
                  item?.classList.toggle('active');
                }}
              >
                What is IVD (In Vitro Diagnostics)?
                <span className="icon">&#9660;</span>
              </button>
              <div className="faq-answer">
                <div className="faq-answer-inner">
                  In Vitro Diagnostics (IVD) refers to tests done on samples such as blood or tissue that have been taken from the human body. IVD tests are used to detect diseases or other conditions, and can be used to monitor a person's overall health to help cure, treat, or prevent diseases.
                </div>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-question" onClick={(e) => e.currentTarget.parentElement?.classList.toggle('active')}>
                How are your products tested?
                <span className="icon">&#9660;</span>
              </button>
              <div className="faq-answer">
                <div className="faq-answer-inner">
                  All our products undergo rigorous quality testing protocols including precision testing, accuracy validation, linearity assessment, and stability studies. We ensure every batch meets our stringent quality standards before release.
                </div>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-question" onClick={(e) => e.currentTarget.parentElement?.classList.toggle('active')}>
                Who uses your products?
                <span className="icon">&#9660;</span>
              </button>
              <div className="faq-answer">
                <div className="faq-answer-inner">
                  Our products are used by healthcare providers, clinical laboratories, research centers, corporate hospitals, and diagnostic centers across India and internationally.
                </div>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-question" onClick={(e) => e.currentTarget.parentElement?.classList.toggle('active')}>
                Are your products FDA compliant?
                <span className="icon">&#9660;</span>
              </button>
              <div className="faq-answer">
                <div className="faq-answer-inner">
                  Yes, our products are manufactured in compliance with regulatory standards and undergo thorough quality assurance processes to meet industry requirements.
                </div>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-question" onClick={(e) => e.currentTarget.parentElement?.classList.toggle('active')}>
                Do you offer customer support?
                <span className="icon">&#9660;</span>
              </button>
              <div className="faq-answer">
                <div className="faq-answer-inner">
                  Yes, we provide comprehensive customer support including technical assistance, product training, and after-sales service. You can reach us via phone, email, or WhatsApp.
                </div>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-question" onClick={(e) => e.currentTarget.parentElement?.classList.toggle('active')}>
                How can I place an order?
                <span className="icon">&#9660;</span>
              </button>
              <div className="faq-answer">
                <div className="faq-answer-inner">
                  You can place orders through our contact page, by calling our sales team at +91 9599965602, or via WhatsApp at +91 8766305435. We also accept orders through email at company@ashskychem.com.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="section" style={{ background: 'var(--color-gray-light)' }}>
        <div className="container">
          <div className="grid-2">
            <div>
              <span className="section-tag">Get in Touch</span>
              <h2>Have Questions?</h2>
              <p>Fill out the form and our team will get back to you within 24 hours.</p>
              <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert('Thank you! We will get back to you soon.'); }}>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" className="form-control" placeholder="Your name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" className="form-control" placeholder="your@email.com" required />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" className="form-control" placeholder="Your message..." required></textarea>
                </div>
                <button type="submit" className="btn btn-primary">Send Message</button>
              </form>
            </div>
            <div className="featured-img">
              <img src="/assets/images/laboratory-2.jpg" alt="Laboratory" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
