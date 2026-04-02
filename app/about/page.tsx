import Link from 'next/link';

export default function About() {
  return (
    <>
      <section className="video-hero" style={{ backgroundColor: '#0f172a' }}>
        <video autoPlay loop muted playsInline className="video-bg" style={{ objectFit: 'contain', zIndex: 1 }}>
          <source src="https://videos.pexels.com/video-files/8381320/8381320-uhd_2560_1440_25fps.mp4" type="video/mp4" />
        </video>
        <div className="video-overlay" style={{ display: 'none' }}></div>
        <div className="hero-content" style={{ zIndex: 3, textAlign: 'center' }}>
          <h1 className="hero-title" style={{ fontSize: '4rem', fontWeight: 800, color: '#ffffff', textShadow: '0 4px 16px rgba(0,0,0,0.85)' }}>About Us</h1>
          <p className="hero-subtitle" style={{ fontSize: '1.4rem', color: '#ffffff', fontWeight: 600, textShadow: '0 2px 10px rgba(0,0,0,0.85)', maxWidth: '700px', margin: '0 auto' }}>Better testing systems for better diagnostics and preventive health.</p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div>
              <span className="section-tag">Who We Are</span>
              <h2>ASHSKY CHEM INDIA PRIVATE LIMITED</h2>
              <p>ASHSKY CHEM INDIA PRIVATE LIMITED is an in-vitro diagnostic manufacturing company headquartered in Delhi, incorporated in July 2022. Our organization specializes in hematology and biochemistry reagents alongside diagnostic instrumentation.</p>
              <p>We operate as a manufacturer, wholesaler, and exporter with four branch offices spanning India to serve small laboratories, corporate hospitals, and research institutes.</p>
              <p>The company is led by a dedicated Managing Director with a vision to provide the best diagnostic solutions to healthcare professionals across the country.</p>
            </div>
            <div className="featured-img">
              <img src="/assets/images/laboratory.jpg" alt="Our Laboratory" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="section" style={{ background: 'var(--color-gray-light)' }}>
        <div className="container text-center">
          <span className="section-tag">Our Mission</span>
          <h2 style={{ marginBottom: '20px' }}>Better Testing Systems for Better Diagnostics</h2>
          <p style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.1rem', lineHeight: '1.9' }}>Our guiding principle is: "Better testing systems for better diagnostics and preventive health." We strive to develop top-notch in-vitro Diagnostic Reagents and products across hematology and clinical chemistry sectors, ensuring that healthcare professionals have the tools they need to deliver accurate and timely results.</p>
        </div>
      </section>

      {/* Products & Services */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">What We Offer</span>
            <h2>Products &amp; Services</h2>
          </div>
          <div className="grid-4">
            <div className="service-highlight">
              <div className="icon">&#9879;</div>
              <div>
                <h4>Hematology Reagents</h4>
                <p>Designed for 3-part and 5-part hematology analyzers. Includes Diluents, Lyse, and Probe Cleaners.</p>
              </div>
            </div>
            <div className="service-highlight">
              <div className="icon">&#128300;</div>
              <div>
                <h4>Biochemistry Reagents</h4>
                <p>Glucose, Triglycerides, Alkaline Phosphatase, Albumin, Creatinine, Cholesterol kits and more.</p>
              </div>
            </div>
            <div className="service-highlight">
              <div className="icon">&#9881;</div>
              <div>
                <h4>Biochemistry Analyzers</h4>
                <p>Semi-Auto Biochemistry Analyzers (AEROCHEM C-10) for clinical diagnostics.</p>
              </div>
            </div>
            <div className="service-highlight">
              <div className="icon">&#128296;</div>
              <div>
                <h4>Micro Pipettes</h4>
                <p>ASHSKY Micro Pipettes for precise liquid handling in laboratory settings.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h3>1050+</h3>
              <p>Happy Clients</p>
            </div>
            <div className="stat-item">
              <h3>8000+</h3>
              <p>Laboratories Served</p>
            </div>
            <div className="stat-item">
              <h3>15</h3>
              <p>Years Experience</p>
            </div>
            <div className="stat-item">
              <h3>4</h3>
              <p>Branch Offices</p>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Hours */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div>
              <span className="section-tag">Visit Us</span>
              <h2>Our Location</h2>
              <div style={{ marginTop: '24px' }}>
                <div className="contact-info-item" style={{ color: 'var(--color-dark)' }}>
                  <div className="icon" style={{ background: 'rgba(103,61,230,0.1)', color: 'var(--color-primary)' }}>&#128205;</div>
                  <div>
                    <h4 style={{ color: 'var(--color-dark)' }}>Address</h4>
                    <p style={{ color: 'var(--color-gray)' }}>C-02, Block-C, Sector 88, Noida-201301, India</p>
                  </div>
                </div>
                <div className="contact-info-item" style={{ color: 'var(--color-dark)' }}>
                  <div className="icon" style={{ background: 'rgba(103,61,230,0.1)', color: 'var(--color-primary)' }}>&#128337;</div>
                  <div>
                    <h4 style={{ color: 'var(--color-dark)' }}>Operating Hours</h4>
                    <p style={{ color: 'var(--color-gray)' }}>Monday - Saturday: 9:30 AM - 6:30 PM</p>
                  </div>
                </div>
                <div className="contact-info-item" style={{ color: 'var(--color-dark)' }}>
                  <div className="icon" style={{ background: 'rgba(103,61,230,0.1)', color: 'var(--color-primary)' }}>&#128222;</div>
                  <div>
                    <h4 style={{ color: 'var(--color-dark)' }}>Phone</h4>
                    <p style={{ color: 'var(--color-gray)' }}><a href="tel:+919599965602" style={{ color: 'var(--color-primary)' }}>+91 9599965602</a></p>
                  </div>
                </div>
              </div>
            </div>
            <div className="featured-img">
              <img src="/assets/images/stats-image.png" alt="ASHSKY CHEM Stats" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <h2>Partner With Us</h2>
          <p>Join our growing network of laboratories and healthcare institutions across India.</p>
          <Link href="/contact" className="btn btn-white">Contact Us</Link>
        </div>
      </section>
    </>
  );
}
