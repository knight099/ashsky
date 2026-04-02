import Link from "next/link";

export default function Services() {
  return (
    <>
      {/* Page Hero */}
      <section style={{ paddingTop: '180px', paddingBottom: '40px', backgroundColor: '#ffffff' }}>
        <div className="container">
          <h1 style={{ fontSize: '4.8rem', fontWeight: 300, color: 'var(--color-primary)', letterSpacing: '-1.5px', maxWidth: '800px', lineHeight: '1.05', marginBottom: '60px' }}>
            Our Services
          </h1>
          <div style={{ display: 'flex', gap: '32px', borderBottom: '1px solid #e5e7eb' }}>
            <span style={{ fontSize: '1.05rem', fontWeight: 500, color: 'var(--color-primary)', borderBottom: '2px solid var(--color-primary)', paddingBottom: '12px', marginBottom: '-1px', cursor: 'pointer' }}>Services</span>
            <span style={{ fontSize: '1.05rem', fontWeight: 400, color: 'var(--color-gray)', paddingBottom: '12px', cursor: 'pointer' }}>Capabilities</span>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">What We Offer</span>
            <h2>Product Categories</h2>
            <p>We specialize in manufacturing high-quality diagnostic reagents and instruments.</p>
          </div>
          <div className="grid-2">
            {/* Biochemistry Reagents */}
            <div className="category-card">
              <img src="/assets/images/biochem-reagents-category.jpg" alt="Biochemistry Reagents" />
              <div className="category-card-overlay">
                <h3>Biochemistry Reagents</h3>
                <p>Used in semi-automatic biochemistry analyzers to measure components of biological samples including blood, urine, plasma, or serum.</p>
                <a href="/assets/docs/biochemistry-reagents-catalog.pdf" className="btn btn-sm btn-white" target="_blank" rel="noopener noreferrer">View Catalog</a>
              </div>
            </div>
            {/* Hematology Reagents */}
            <div className="category-card">
              <img src="/assets/images/hematology-reagents-category.png" alt="Hematology Reagents" />
              <div className="category-card-overlay">
                <h3>Hematology Reagents</h3>
                <p>Used in hematology analyzers to diagnose diseases by analyzing blood samples. Includes diluents, lyse, cleaning solutions, and hemolytic agents.</p>
                <a href="/assets/docs/hematology-reagents-catalog.pdf" className="btn btn-sm btn-white" target="_blank" rel="noopener noreferrer">View Catalog</a>
              </div>
            </div>
            {/* Biochemistry Analyzers */}
            <div className="category-card">
              <img src="/assets/images/biochem-analyzer-category.png" alt="Biochemistry Analyzers" />
              <div className="category-card-overlay">
                <h3>Biochemistry Analyzers</h3>
                <p>Semi-automatic biochemistry analyzers for measuring components of biological samples with precision and accuracy.</p>
                <a href="/assets/docs/biochemistry-reagents-catalog.pdf" className="btn btn-sm btn-white" target="_blank" rel="noopener noreferrer">View Catalog</a>
              </div>
            </div>
            {/* Hematology Analyzer */}
            <div className="category-card">
              <img src="/assets/images/hematology-analyzer.png" alt="Hematology Analyzer" />
              <div className="category-card-overlay">
                <h3>Hematology Analyzer</h3>
                <p>Advanced hematology analyzers designed for 3-part and 5-part differential analysis with reliable results.</p>
                <a href="/assets/docs/hematology-reagents-catalog.pdf" className="btn btn-sm btn-white" target="_blank" rel="noopener noreferrer">View Catalog</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Biochemistry Reagents Table */}
      <section className="section" style={{ background: 'var(--color-gray-light)' }} id="biochemistry-reagents">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Product List</span>
            <h2>Biochemistry Reagents</h2>
            <p>Complete range of 35 biochemistry reagents with detailed specifications.</p>
          </div>
          <div className="product-table-wrapper">
            <table className="product-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Product Name</th>
                  <th>Code</th>
                  <th>Specification</th>
                  <th>Document</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>1</td><td>Albumin BCG</td><td>ASH1001/ALB1101</td><td>100ml</td><td><a href="/assets/docs/albumin.pdf" target="_blank" rel="noopener noreferrer">PDF</a></td></tr>
                <tr><td>2</td><td>Total Protein</td><td>ASH1002/VTP1102</td><td>100ml</td><td><a href="/assets/docs/total-protein.pdf" target="_blank" rel="noopener noreferrer">PDF</a></td></tr>
                <tr><td>3</td><td>Magnesium</td><td>ASH1003/MAG1103</td><td>25ml</td><td>—</td></tr>
                <tr><td>4</td><td>Calcium Arsenazo</td><td>ASH1004/CAL1104</td><td>1 vial x50ml</td><td><a href="/assets/docs/calcium.pdf" target="_blank" rel="noopener noreferrer">PDF</a></td></tr>
                <tr><td>5</td><td>Sodium Colorimetric</td><td>ASH1005/SOD1105</td><td>25x1ml</td><td><a href="/assets/docs/sodium.pdf" target="_blank" rel="noopener noreferrer">PDF</a></td></tr>
                <tr><td>6</td><td>Potassium Colorimetric</td><td>ASH1006/POT1106</td><td>25x1ml</td><td><a href="/assets/docs/potassium.pdf" target="_blank" rel="noopener noreferrer">PDF</a></td></tr>
                <tr><td>7</td><td>Chloride MTC</td><td>ASH1007/CHL1107</td><td>25x1ml</td><td><a href="/assets/docs/chloride.pdf" target="_blank" rel="noopener noreferrer">PDF</a></td></tr>
                <tr><td>8</td><td>Phosphorus UV</td><td>ASH1008/PHO1108</td><td>25x1ml</td><td>—</td></tr>
                <tr><td>9</td><td>Cholinesterase</td><td>ASH1009/CHO1109</td><td>10ml</td><td>—</td></tr>
                <tr><td>10</td><td>Amylase CGAL</td><td>ASH1010/AMY1110</td><td>1x10ml</td><td><a href="/assets/docs/amylase.pdf" target="_blank" rel="noopener noreferrer">PDF</a></td></tr>
                <tr><td>11</td><td>Creatinine (2 Reagent)</td><td>ASH1011/CRE1111</td><td>100ml</td><td><a href="/assets/docs/creatinine-2r.pdf" target="_blank" rel="noopener noreferrer">PDF</a></td></tr>
                <tr><td>12</td><td>Creatinine (1 Reagent)</td><td>ASH1012/CRE1112</td><td>100ml</td><td><a href="/assets/docs/creatinine-1r.pdf" target="_blank" rel="noopener noreferrer">PDF</a></td></tr>
                <tr><td>13</td><td>Bilirubin D&amp;T (1 Reagent)</td><td>ASH1013/BIL1113</td><td>100ml</td><td>—</td></tr>
                <tr><td>14</td><td>Bilirubin D&amp;T (2 Reagent)</td><td>ASH1014/BIL1114</td><td>100ml</td><td><a href="/assets/docs/bilirubin.pdf" target="_blank" rel="noopener noreferrer">PDF</a></td></tr>
                <tr><td>15</td><td>LDH-P IFCC Kinetic</td><td>ASH1015/LDH1115</td><td>25ml</td><td><a href="/assets/docs/ldh-p.pdf" target="_blank" rel="noopener noreferrer">PDF</a></td></tr>
                <tr><td>16</td><td>Gamma GT IFCC</td><td>ASH1016/GAM1116</td><td>25ml</td><td>—</td></tr>
                <tr><td>17</td><td>Micro Protein</td><td>ASH1017/MICP1117</td><td>50ml</td><td>—</td></tr>
                <tr><td>18</td><td>LDL Cholesterol</td><td>ASH1018/LDC1118</td><td>40ml/20ml</td><td><a href="/assets/docs/ldl-cholesterol.pdf" target="_blank" rel="noopener noreferrer">PDF</a></td></tr>
                <tr><td>19</td><td>HDL Cholesterol</td><td>ASH1019/HDC1119</td><td>40ml/20ml</td><td><a href="/assets/docs/hdl-cholesterol.pdf" target="_blank" rel="noopener noreferrer">PDF</a></td></tr>
                <tr><td>20</td><td>SGOT IFCC</td><td>ASH1020/SGO1120</td><td>100ml</td><td><a href="/assets/docs/sgot.pdf" target="_blank" rel="noopener noreferrer">PDF</a></td></tr>
                <tr><td>21</td><td>SGPT IFCC</td><td>ASH1021/SGT1121</td><td>100ml</td><td><a href="/assets/docs/sgpt.pdf" target="_blank" rel="noopener noreferrer">PDF</a></td></tr>
                <tr><td>22</td><td>Triglyceride GPO/POD</td><td>ASH1022/TRG1122</td><td>100ml</td><td><a href="/assets/docs/triglyceride.pdf" target="_blank" rel="noopener noreferrer">PDF</a></td></tr>
                <tr><td>23</td><td>Cholesterol GPO/POD</td><td>ASH1023/CHO1123</td><td>100ml</td><td><a href="/assets/docs/cholesterol.pdf" target="_blank" rel="noopener noreferrer">PDF</a></td></tr>
                <tr><td>24</td><td>Urea UV Kinetic</td><td>ASH1024/URV1124</td><td>100ml</td><td><a href="/assets/docs/urea-uv.pdf" target="_blank" rel="noopener noreferrer">PDF</a></td></tr>
                <tr><td>25</td><td>Uric Acid</td><td>ASH1025/URA1125</td><td>100ml</td><td><a href="/assets/docs/uric-acid.pdf" target="_blank" rel="noopener noreferrer">PDF</a></td></tr>
                <tr><td>26</td><td>Alkaline Phosphatase</td><td>ASH1026/ALP1126</td><td>50ml</td><td><a href="/assets/docs/alkaline-phosphatase.pdf" target="_blank" rel="noopener noreferrer">PDF</a></td></tr>
                <tr><td>27</td><td>Glucose GOD/POD</td><td>ASH1027/GLU1127</td><td>500ml/200ml</td><td><a href="/assets/docs/glucose.pdf" target="_blank" rel="noopener noreferrer">PDF</a></td></tr>
                <tr><td>28</td><td>CK-NAC</td><td>ASH1028/CKN1128</td><td>10ml</td><td>—</td></tr>
                <tr><td>29</td><td>CK-MB</td><td>ASH1029/CKM1129</td><td>10ml</td><td>—</td></tr>
                <tr><td>30</td><td>Lipase</td><td>ASH1030/LIP1130</td><td>12ml</td><td><a href="/assets/docs/lipase.pdf" target="_blank" rel="noopener noreferrer">PDF</a></td></tr>
                <tr><td>31</td><td>Ammonia UV Kinetic</td><td>ASH1031/AMM1131</td><td>25ml</td><td>—</td></tr>
                <tr><td>32</td><td>ADA</td><td>ASH1032/ADA1132</td><td>2x15ml</td><td>—</td></tr>
                <tr><td>33</td><td>CRP</td><td>ASH1033/CR1133</td><td>50ml</td><td><a href="/assets/docs/crp.pdf" target="_blank" rel="noopener noreferrer">PDF</a></td></tr>
                <tr><td>34</td><td>RA Factor</td><td>ASH1034/RA1134</td><td>50ml</td><td><a href="/assets/docs/ra-factor.pdf" target="_blank" rel="noopener noreferrer">PDF</a></td></tr>
                <tr><td>35</td><td>HBA1C</td><td>ASH1035/HB1135</td><td>40ml/20ml</td><td>—</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Hematology Reagents */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div>
              <span className="section-tag">Hematology</span>
              <h2>Hematology Reagents</h2>
              <p>Our hematology reagents are designed for 3-part and 5-part hematology analyzers. The range includes Diluents, Lyse, Probe Cleaners, and hemolytic agents for comprehensive blood analysis.</p>
              <p>Each reagent is formulated to deliver precise, reproducible results in clinical diagnostics.</p>
              <div style={{ marginTop: '24px' }}>
                <a href="/assets/docs/hematology-reagents-catalog.pdf" className="btn btn-primary" target="_blank" rel="noopener noreferrer">Download Catalog</a>
              </div>
            </div>
            <div className="featured-img">
              <img src="/assets/images/hematology-reagents-hero.png" alt="Hematology Reagents" />
            </div>
          </div>
        </div>
      </section>

      {/* Healthcare Solutions Image Grid */}
      <section className="section" style={{ background: 'var(--color-gray-light)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Healthcare Solutions</span>
            <h2>Reliable Healthcare Solutions</h2>
            <p>Ashsky Chem India Pvt Ltd specializes in reliable healthcare solutions, ensuring quality and compliance in services.</p>
          </div>
          <div className="image-grid">
            <div className="image-grid-item">
              <img src="/assets/images/chemicals.png" alt="Chemicals and Lab Equipment" />
              <div className="overlay"><span>Chemicals</span></div>
            </div>
            <div className="image-grid-item">
              <img src="/assets/images/healthcare-professional.jpg" alt="Healthcare Professional" />
              <div className="overlay"><span>Learn</span></div>
            </div>
            <div className="image-grid-item">
              <img src="/assets/images/laboratory.jpg" alt="Laboratory" />
              <div className="overlay"><span>Research</span></div>
            </div>
            <div className="image-grid-item">
              <img src="/assets/images/modern-medical.jpg" alt="Modern Medical Environment" />
              <div className="overlay"><span>Explore</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Rapid Card */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div className="featured-img">
              <img src="/assets/images/rapid-test-card.webp" alt="Rapid Test Card" />
            </div>
            <div>
              <span className="section-tag">Infectious Disease Testing</span>
              <h2>Rapid Test Cards</h2>
              <p>Our rapid test card range covers infectious disease testing including Hepatitis B (HBsAg) test cards with 99% specificity. Designed for quick and accurate point-of-care diagnostics.</p>
              <Link href="/contact" className="btn btn-outline" style={{ marginTop: '16px' }}>Inquire Now</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section" style={{ background: 'var(--color-gray-light)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Testimonials</span>
            <h2>Customer Feedback</h2>
          </div>
          <div className="grid-2">
            <div className="testimonial-card">
              <div className="testimonial-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p className="testimonial-text">"Ashsky Chem has significantly improved our healthcare operations. Highly recommend their services!"</p>
              <div className="testimonial-author">
                <img src="/assets/images/avatar-ravi.jpg" alt="Ravi Sharma" />
                <div className="testimonial-author-info">
                  <h4>Ravi Sharma</h4>
                  <p>Delhi, India</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p className="testimonial-text">"The team at Ashsky Chem India Pvt Ltd is professional and dedicated. Their expertise in healthcare has been invaluable to our organization's success and growth."</p>
              <div className="testimonial-author">
                <img src="/assets/images/avatar-anita.jpg" alt="Anita Verma" />
                <div className="testimonial-author-info">
                  <h4>Anita Verma</h4>
                  <p>Delhi, India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <h2>Need Custom Diagnostic Solutions?</h2>
          <p>Contact us today to discuss your requirements and discover how our products can serve your laboratory needs.</p>
          <Link href="/contact" className="btn btn-white">Get in Touch</Link>
        </div>
      </section>
    </>
  );
}
