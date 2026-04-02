import Link from "next/link";

export default function Manufacturing() {
  return (
    <>
      <section className="page-hero" style={{ 
        backgroundImage: 'url(https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=2800,fit=crop/dJo531vN51t06RgQ/untitled-design-10-YX4aBQv3oZf9ZW31.png)', 
        backgroundSize: 'cover', 
        backgroundPosition: 'center',
        padding: '220px 0 160px',
        minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ fontSize: '3.5rem', fontWeight: 800, color: '#0f172a', textShadow: '0 2px 20px rgba(255,255,255,0.8)' }}>Manufacturing Unit</h1>
          <p style={{ fontSize: '1.25rem', opacity: 1, fontWeight: 600, color: '#1e293b', textShadow: '0 2px 10px rgba(255,255,255,0.8)' }}>State-of-the-art diagnostic reagents manufacturing facility.</p>
        </div>
      </section>

      {/* Manufacturing Overview */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div>
              <span className="section-tag">Our Facility</span>
              <h2>Manufacturing Unit</h2>
              <p>ASHSKY operates a diagnostic reagents manufacturing facility in Noida, New Delhi. Our organization specializes in the development of top-notch in-vitro Diagnostic Reagents and products across hematology and clinical chemistry sectors.</p>
              <p>We have established ourselves as an undisputed leader in the advance clinical Diagnostic Reagents manufacturers list, with a state-of-the-art automated Hematology Diagnostic Reagents plant.</p>
              <div style={{ marginTop: '24px', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                <div style={{ background: 'rgba(103,61,230,0.1)', padding: '20px', borderRadius: 'var(--radius)', textAlign: 'center', flex: 1, minWidth: '150px' }}>
                  <h3 style={{ color: 'var(--color-primary)', fontSize: '1.8rem' }}>1.2M</h3>
                  <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: 500 }}>Litres / Year</p>
                </div>
                <div style={{ background: 'rgba(0,176,144,0.1)', padding: '20px', borderRadius: 'var(--radius)', textAlign: 'center', flex: 1, minWidth: '150px' }}>
                  <h3 style={{ color: 'var(--color-success)', fontSize: '1.8rem' }}>24/7</h3>
                  <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: 500 }}>Quality Control</p>
                </div>
                <div style={{ background: 'rgba(252,81,133,0.1)', padding: '20px', borderRadius: 'var(--radius)', textAlign: 'center', flex: 1, minWidth: '150px' }}>
                  <h3 style={{ color: 'var(--color-danger)', fontSize: '1.8rem' }}>ISO</h3>
                  <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: 500 }}>Certified</p>
                </div>
              </div>
            </div>
            <div className="featured-img">
              <img src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1440,h=1505,fit=crop/dJo531vN51t06RgQ/1771444464075-1-gLDpo7IKUZEHuQIl.png" alt="Manufacturing Facility Workflow" style={{ borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section" style={{ background: 'var(--color-gray-light)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Gallery</span>
            <h2>Manufacturing Unit Gallery</h2>
            <p>Take a look inside our modern manufacturing facility.</p>
          </div>
          <div className="gallery-grid">
            <div className="gallery-item">
              <img src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1440,h=1840,fit=crop/dJo531vN51t06RgQ/20260115_184646_0000-QhDoGxbiBQQ50Gdj.png" alt="Manufacturing Pipeline" />
            </div>
            <div className="gallery-item">
              <img src="/assets/images/laboratory.jpg" alt="Laboratory Workspace" />
            </div>
            <div className="gallery-item">
              <img src="/assets/images/laboratory-2.jpg" alt="Laboratory Equipment" />
            </div>
            <div className="gallery-item">
              <img src="/assets/images/chemicals.png" alt="Chemical Processing" />
            </div>
            <div className="gallery-item">
              <img src="/assets/images/service-capability.png" alt="Service Capability" />
            </div>
            <div className="gallery-item">
              <img src="/assets/images/stats-image.png" alt="Production Statistics" />
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Capabilities</span>
            <h2>Key Features</h2>
          </div>
          <div className="grid-3">
            <div className="service-highlight" style={{ flexDirection: 'column', textAlign: 'center', padding: '32px' }}>
              <div className="icon" style={{ margin: '0 auto 16px', width: '56px', height: '56px', fontSize: '1.5rem' }}>&#127981;</div>
              <h4>Modern Facility</h4>
              <p>State-of-the-art automated manufacturing plant located in Noida, New Delhi.</p>
            </div>
            <div className="service-highlight" style={{ flexDirection: 'column', textAlign: 'center', padding: '32px' }}>
              <div className="icon" style={{ margin: '0 auto 16px', width: '56px', height: '56px', fontSize: '1.5rem' }}>&#128202;</div>
              <h4>High Capacity</h4>
              <p>Annual production capacity of 1.2 million litres of diagnostic reagents.</p>
            </div>
            <div className="service-highlight" style={{ flexDirection: 'column', textAlign: 'center', padding: '32px' }}>
              <div className="icon" style={{ margin: '0 auto 16px', width: '56px', height: '56px', fontSize: '1.5rem' }}>&#128101;</div>
              <h4>Expert Team</h4>
              <p>Formidable development team ensuring consistent quality and innovation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <h2>Want to Visit Our Facility?</h2>
          <p>Schedule a visit to see our manufacturing process firsthand.</p>
          <Link href="/contact" className="btn btn-white">Schedule a Visit</Link>
        </div>
      </section>
    </>
  );
}
