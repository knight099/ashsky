import Link from "next/link";

export default function HematologyAnalyzer() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Hematology Analyzer</h1>
          <p>Advanced hematology analyzers for accurate blood analysis.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div className="featured-img" style={{ height: '500px' }}>
              <img src="/assets/images/hematology-analyzer.png" alt="Hematology Analyzer" style={{ objectFit: 'contain', background: '#f9f9f9', padding: '20px' }} />
            </div>
            <div>
              <span className="section-tag">Product</span>
              <h2>Hematology Analyzer</h2>
              <p>Our advanced hematology analyzers are designed for 3-part and 5-part differential analysis, delivering reliable and accurate results for clinical diagnostics.</p>
              <p>The analyzers are compatible with ASHSKY hematology reagents including diluents, lyse, and probe cleaners for optimal performance.</p>
              <h4 style={{ marginTop: '24px', marginBottom: '12px' }}>Key Features:</h4>
              <ul style={{ listStyle: 'disc', paddingLeft: '20px' }}>
                <li style={{ marginBottom: '8px', color: '#555' }}>3-part and 5-part differential analysis</li>
                <li style={{ marginBottom: '8px', color: '#555' }}>High throughput and accuracy</li>
                <li style={{ marginBottom: '8px', color: '#555' }}>Compatible with ASHSKY hematology reagents</li>
                <li style={{ marginBottom: '8px', color: '#555' }}>User-friendly interface</li>
                <li style={{ marginBottom: '8px', color: '#555' }}>Compact design for any laboratory setting</li>
              </ul>
              <div style={{ marginTop: '24px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <a href="/assets/docs/hematology-reagents-catalog.pdf" className="btn btn-primary" target="_blank" rel="noopener noreferrer">Download Catalog</a>
                <Link href="/contact" className="btn btn-outline">Inquire Now</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>Interested in Our Analyzers?</h2>
          <p>Contact our team for pricing, specifications, and ordering information.</p>
          <Link href="/contact" className="btn btn-white">Contact Us</Link>
        </div>
      </section>
    </>
  );
}
