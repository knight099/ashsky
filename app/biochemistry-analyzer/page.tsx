import Link from "next/link";

export default function BiochemistryAnalyzer() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Biochemistry Analyzer</h1>
          <p>Semi-automatic biochemistry analyzers for precision diagnostics.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div className="featured-img" style={{ height: '500px' }}>
              <img src="/assets/images/biochem-analyzer-category.png" alt="Biochemistry Analyzer" style={{ objectFit: 'contain', background: '#f9f9f9', padding: '20px' }} />
            </div>
            <div>
              <span className="section-tag">Product</span>
              <h2>Biochemistry Analyzer</h2>
              <p>Our semi-automatic biochemistry analyzers are used to measure the components of biological samples. These samples can be blood, urine, plasma, or serum, providing accurate diagnostic results.</p>
              <p>The AEROCHEM C-10 is our flagship biochemistry analyzer, designed for reliability and ease of use in clinical settings.</p>
              <h4 style={{ marginTop: '24px', marginBottom: '12px' }}>Key Features:</h4>
              <ul style={{ listStyle: 'disc', paddingLeft: '20px' }}>
                <li style={{ marginBottom: '8px', color: '#555' }}>Semi-automatic operation</li>
                <li style={{ marginBottom: '8px', color: '#555' }}>Measures blood, urine, plasma, and serum samples</li>
                <li style={{ marginBottom: '8px', color: '#555' }}>Compatible with ASHSKY biochemistry reagents</li>
                <li style={{ marginBottom: '8px', color: '#555' }}>High precision and accuracy</li>
                <li style={{ marginBottom: '8px', color: '#555' }}>Easy calibration and maintenance</li>
              </ul>
              <div style={{ marginTop: '24px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <a href="/assets/docs/biochemistry-reagents-catalog.pdf" className="btn btn-primary" target="_blank" rel="noopener noreferrer">Download Catalog</a>
                <Link href="/contact" className="btn btn-outline">Inquire Now</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>Need a Biochemistry Analyzer?</h2>
          <p>Get in touch with our team for product details and ordering.</p>
          <Link href="/contact" className="btn btn-white">Contact Us</Link>
        </div>
      </section>
    </>
  );
}
