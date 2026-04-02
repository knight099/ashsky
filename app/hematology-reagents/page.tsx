import Link from "next/link";

export default function HematologyReagents() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Hematology Reagents</h1>
          <p>Complete range of reagents for hematology analyzers.</p>
        </div>
      </section>

      {/* Our Projects / Showcase */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Projects</span>
            <h2>Featured Solutions</h2>
          </div>
          <div className="grid-3">
            <div className="card">
              <img src="/assets/images/residence-1.jpg" alt="Sunshine Bay Residence" className="card-img" />
              <div className="card-body">
                <h3>Sunshine Bay Residence</h3>
                <p>Features full air conditioning, a private pool, 3 on-suite bedrooms and open living space for modern healthcare facilities.</p>
              </div>
            </div>
            <div className="card">
              <img src="/assets/images/residence-2.jpg" alt="Bridgewater Joy Residence" className="card-img" />
              <div className="card-body">
                <h3>Bridgewater Joy Residence</h3>
                <p>Designed by architect James Smith with beautiful lake Michigan views, providing an ideal environment for healthcare operations.</p>
              </div>
            </div>
            <div className="card">
              <img src="/assets/images/residence-3.jpg" alt="Pleasantview Gem Inn" className="card-img" />
              <div className="card-body">
                <h3>Pleasantview Gem Inn</h3>
                <p>Family-oriented properties with underground parking and floor-to-ceiling windows for optimal natural lighting.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hematology Reagents Info */}
      <section className="section" style={{ background: 'var(--color-gray-light)' }}>
        <div className="container">
          <div className="grid-2">
            <div>
              <span className="section-tag">Products</span>
              <h2>Hematology Reagent Range</h2>
              <p>Our hematology reagents are designed for 3-part and 5-part hematology analyzers. The range includes:</p>
              <ul style={{ listStyle: 'disc', paddingLeft: '20px', marginTop: '16px' }}>
                <li style={{ marginBottom: '10px', color: '#555' }}><strong>Diluents</strong> — For sample dilution and preparation</li>
                <li style={{ marginBottom: '10px', color: '#555' }}><strong>Lyse</strong> — For red blood cell lysis</li>
                <li style={{ marginBottom: '10px', color: '#555' }}><strong>Probe Cleaners</strong> — For analyzer maintenance</li>
                <li style={{ marginBottom: '10px', color: '#555' }}><strong>Hemolytic Agents</strong> — For comprehensive blood analysis</li>
              </ul>
              <a href="/assets/docs/hematology-reagents-catalog.pdf" className="btn btn-primary" target="_blank" rel="noopener noreferrer" style={{ marginTop: '20px' }}>Download Catalog</a>
            </div>
            <div className="featured-img">
              <img src="/assets/images/hematology-reagents-hero.png" alt="Hematology Reagents" />
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>Order Hematology Reagents</h2>
          <p>Contact our sales team for bulk orders and pricing information.</p>
          <Link href="/contact" className="btn btn-white">Get in Touch</Link>
        </div>
      </section>
    </>
  );
}
