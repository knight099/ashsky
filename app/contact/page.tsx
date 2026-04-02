"use client";

import Link from "next/link";

export default function Contact() {
  return (
    <>
      <section style={{ paddingTop: '180px', paddingBottom: '40px', backgroundColor: '#ffffff' }}>
        <div className="container">
          <h1 style={{ fontSize: '4.8rem', fontWeight: 300, color: 'var(--color-primary)', letterSpacing: '-1.5px', maxWidth: '800px', lineHeight: '1.05', marginBottom: '60px' }}>
            Contact Us
          </h1>
          <div style={{ display: 'flex', gap: '32px', borderBottom: '1px solid #e5e7eb' }}>
            <span style={{ fontSize: '1.05rem', fontWeight: 500, color: 'var(--color-primary)', borderBottom: '2px solid var(--color-primary)', paddingBottom: '12px', marginBottom: '-1px', cursor: 'pointer' }}>Get in Touch</span>
            <span style={{ fontSize: '1.05rem', fontWeight: 400, color: 'var(--color-gray)', paddingBottom: '12px', cursor: 'pointer' }}>Locations</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            {/* Contact Form */}
            <div>
              <span className="section-tag">Send a Message</span>
              <h2 style={{ marginBottom: '24px' }}>We'd Love to Hear From You</h2>
              <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert('Thank you! We will get back to you soon.'); }}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="fname">First Name *</label>
                    <input type="text" id="fname" className="form-control" placeholder="First name" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="lname">Last Name *</label>
                    <input type="text" id="lname" className="form-control" placeholder="Last name" required />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input type="email" id="email" className="form-control" placeholder="your@email.com" required />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea id="message" className="form-control" placeholder="How can we help you?" required></textarea>
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="contact-info-card">
              <h3 style={{ color: 'var(--color-white)', marginBottom: '32px' }}>Contact Information</h3>

              <div className="contact-info-item">
                <div className="icon">&#128205;</div>
                <div>
                  <h4>Address</h4>
                  <p>C-02, Block-C, Sector 88, Noida-201301, India</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="icon">&#128337;</div>
                <div>
                  <h4>Business Hours</h4>
                  <p>10 AM - 6 PM</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="icon">&#128222;</div>
                <div>
                  <h4>Sales / Direct</h4>
                  <p><a href="tel:+919599965602">+91 9599965602</a></p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="icon">&#128100;</div>
                <div>
                  <h4>Human Resources</h4>
                  <p><a href="tel:+916205520995">+91 6205520995</a></p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="icon">&#128172;</div>
                <div>
                  <h4>WhatsApp Support</h4>
                  <p><a href="https://wa.me/918766305435" target="_blank" rel="noopener noreferrer">+91 8766305435</a></p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="icon">&#9993;</div>
                <div>
                  <h4>Email</h4>
                  <p><a href="mailto:company@ashskychem.com">company@ashskychem.com</a></p>
                  <p style={{ marginTop: '4px' }}><a href="mailto:hr.manager@ashskychem.com">hr.manager@ashskychem.com</a></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Description */}
      <section className="section" style={{ background: 'var(--color-gray-light)' }}>
        <div className="container text-center">
          <h2 style={{ marginBottom: '16px' }}>Ashsky Chem India Pvt Ltd</h2>
          <p style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1.05rem' }}>A manufacturer of hematology and biochemistry reagents operating since July 2022, dedicated to healthcare services from Delhi, India. We are committed to providing the highest quality diagnostic solutions to healthcare professionals nationwide.</p>
        </div>
      </section>
    </>
  );
}
