import Link from "next/link";

export default function Documents() {
  return (
    <>
      <section style={{ paddingTop: '180px', paddingBottom: '40px', backgroundColor: '#ffffff' }}>
        <div className="container">
          <h1 style={{ fontSize: '4.8rem', fontWeight: 300, color: 'var(--color-primary)', letterSpacing: '-1.5px', maxWidth: '800px', lineHeight: '1.05', marginBottom: '60px' }}>
            Documentation
          </h1>
          <div style={{ display: 'flex', gap: '32px', borderBottom: '1px solid #e5e7eb' }}>
            <span style={{ fontSize: '1.05rem', fontWeight: 500, color: 'var(--color-primary)', borderBottom: '2px solid var(--color-primary)', paddingBottom: '12px', marginBottom: '-1px', cursor: 'pointer' }}>Catalogs</span>
            <span style={{ fontSize: '1.05rem', fontWeight: 400, color: 'var(--color-gray)', paddingBottom: '12px', cursor: 'pointer' }}>Datasheets</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Downloads</span>
            <h2>Product Documents</h2>
            <p>Access our complete library of product documentation and catalogs.</p>
          </div>

          {/* Catalogs */}
          <h3 style={{ marginBottom: '20px' }}>Product Catalogs</h3>
          <div className="grid-2" style={{ marginBottom: '40px' }}>
            <div className="service-highlight">
              <div className="icon">&#128196;</div>
              <div>
                <h4>Biochemistry Reagents Catalog</h4>
                <p>Complete catalog of 35+ biochemistry reagents with specifications.</p>
                <a href="/assets/docs/biochemistry-reagents-catalog.pdf" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary)', fontWeight: 500, fontSize: '0.9rem' }}>Download PDF &rarr;</a>
              </div>
            </div>
            <div className="service-highlight">
              <div className="icon">&#128196;</div>
              <div>
                <h4>Hematology Reagents Catalog</h4>
                <p>Full range of hematology reagents for 3-part and 5-part analyzers.</p>
                <a href="/assets/docs/hematology-reagents-catalog.pdf" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary)', fontWeight: 500, fontSize: '0.9rem' }}>Download PDF &rarr;</a>
              </div>
            </div>
          </div>

          {/* Individual Product Sheets */}
          <h3 style={{ marginBottom: '20px' }}>Product Data Sheets</h3>
          <div className="product-table-wrapper">
            <table className="product-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Code</th>
                  <th>Document</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Albumin BCG</td><td>ASH1001</td><td><a href="/assets/docs/albumin.pdf" target="_blank" rel="noopener noreferrer">Download</a></td></tr>
                <tr><td>Total Protein</td><td>ASH1002</td><td><a href="/assets/docs/total-protein.pdf" target="_blank" rel="noopener noreferrer">Download</a></td></tr>
                <tr><td>Calcium Arsenazo</td><td>ASH1004</td><td><a href="/assets/docs/calcium.pdf" target="_blank" rel="noopener noreferrer">Download</a></td></tr>
                <tr><td>Sodium Colorimetric</td><td>ASH1005</td><td><a href="/assets/docs/sodium.pdf" target="_blank" rel="noopener noreferrer">Download</a></td></tr>
                <tr><td>Potassium Colorimetric</td><td>ASH1006</td><td><a href="/assets/docs/potassium.pdf" target="_blank" rel="noopener noreferrer">Download</a></td></tr>
                <tr><td>Chloride MTC</td><td>ASH1007</td><td><a href="/assets/docs/chloride.pdf" target="_blank" rel="noopener noreferrer">Download</a></td></tr>
                <tr><td>Amylase CGAL</td><td>ASH1010</td><td><a href="/assets/docs/amylase.pdf" target="_blank" rel="noopener noreferrer">Download</a></td></tr>
                <tr><td>Creatinine (2 Reagent)</td><td>ASH1011</td><td><a href="/assets/docs/creatinine-2r.pdf" target="_blank" rel="noopener noreferrer">Download</a></td></tr>
                <tr><td>Creatinine (1 Reagent)</td><td>ASH1012</td><td><a href="/assets/docs/creatinine-1r.pdf" target="_blank" rel="noopener noreferrer">Download</a></td></tr>
                <tr><td>Bilirubin D&amp;T (2 Reagent)</td><td>ASH1014</td><td><a href="/assets/docs/bilirubin.pdf" target="_blank" rel="noopener noreferrer">Download</a></td></tr>
                <tr><td>LDH-P IFCC Kinetic</td><td>ASH1015</td><td><a href="/assets/docs/ldh-p.pdf" target="_blank" rel="noopener noreferrer">Download</a></td></tr>
                <tr><td>LDL Cholesterol</td><td>ASH1018</td><td><a href="/assets/docs/ldl-cholesterol.pdf" target="_blank" rel="noopener noreferrer">Download</a></td></tr>
                <tr><td>HDL Cholesterol</td><td>ASH1019</td><td><a href="/assets/docs/hdl-cholesterol.pdf" target="_blank" rel="noopener noreferrer">Download</a></td></tr>
                <tr><td>SGOT IFCC</td><td>ASH1020</td><td><a href="/assets/docs/sgot.pdf" target="_blank" rel="noopener noreferrer">Download</a></td></tr>
                <tr><td>SGPT IFCC</td><td>ASH1021</td><td><a href="/assets/docs/sgpt.pdf" target="_blank" rel="noopener noreferrer">Download</a></td></tr>
                <tr><td>Triglyceride GPO/POD</td><td>ASH1022</td><td><a href="/assets/docs/triglyceride.pdf" target="_blank" rel="noopener noreferrer">Download</a></td></tr>
                <tr><td>Cholesterol GPO/POD</td><td>ASH1023</td><td><a href="/assets/docs/cholesterol.pdf" target="_blank" rel="noopener noreferrer">Download</a></td></tr>
                <tr><td>Urea UV Kinetic</td><td>ASH1024</td><td><a href="/assets/docs/urea-uv.pdf" target="_blank" rel="noopener noreferrer">Download</a></td></tr>
                <tr><td>Uric Acid</td><td>ASH1025</td><td><a href="/assets/docs/uric-acid.pdf" target="_blank" rel="noopener noreferrer">Download</a></td></tr>
                <tr><td>Alkaline Phosphatase</td><td>ASH1026</td><td><a href="/assets/docs/alkaline-phosphatase.pdf" target="_blank" rel="noopener noreferrer">Download</a></td></tr>
                <tr><td>Glucose GOD/POD</td><td>ASH1027</td><td><a href="/assets/docs/glucose.pdf" target="_blank" rel="noopener noreferrer">Download</a></td></tr>
                <tr><td>Lipase</td><td>ASH1030</td><td><a href="/assets/docs/lipase.pdf" target="_blank" rel="noopener noreferrer">Download</a></td></tr>
                <tr><td>CRP</td><td>ASH1033</td><td><a href="/assets/docs/crp.pdf" target="_blank" rel="noopener noreferrer">Download</a></td></tr>
                <tr><td>RA Factor</td><td>ASH1034</td><td><a href="/assets/docs/ra-factor.pdf" target="_blank" rel="noopener noreferrer">Download</a></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
