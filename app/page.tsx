import Link from 'next/link';

export default function Home() {
  return (
    <>
      {/* Video Hero Section - Corporate Tata Aesthetic */}
      <section className="video-hero">
        <video autoPlay loop muted playsInline className="video-bg">
          <source src="https://videos.pexels.com/video-files/3191107/3191107-uhd_3840_2160_25fps.mp4" type="video/mp4" />
        </video>
        <div className="video-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Science Led. Diagnostics Driven.</h1>
          <p className="hero-subtitle">
            Pioneering the future of healthcare through high-purity in-vitro diagnostic reagents and intelligent analyzers.
          </p>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginTop: '30px' }}>
            <Link href="/products" className="btn" style={{ background: '#fff', color: '#111', padding: '16px 40px', fontSize: '1rem', fontWeight: 600, borderRadius: '0', textTransform: 'uppercase', letterSpacing: '1px' }}>Explore Solutions</Link>
            <Link href="/about" className="btn btn-outline" style={{ borderColor: 'rgba(255,255,255,0.8)', color: '#fff', padding: '16px 40px', fontSize: '1rem', fontWeight: 600, borderRadius: '0', textTransform: 'uppercase', letterSpacing: '1px' }}>Corporate Profile</Link>
          </div>
        </div>
      </section>

      {/* Corporate Intro Section */}
      <section className="section" style={{ padding: '100px 0', background: '#fff' }}>
        <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.8rem', margin: '0 0 30px', color: '#1e293b', fontWeight: 700, letterSpacing: '-0.5px' }}>Enabling Better Preventive Health</h2>
          <p style={{ fontSize: '1.25rem', color: '#64748b', lineHeight: '1.8' }}>
            ASHSKY CHEM INDIA PRIVATE LIMITED is a dedicated in-vitro diagnostic manufacturing company headquartered in Delhi. We specialize in the meticulous development of top-tier diagnostic reagents across the hematology and clinical chemistry sectors.
          </p>
        </div>
      </section>

      {/* Enterprise Stats Section */}
      <section className="stats-section" style={{ background: '#f8fafc', padding: '80px 0', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
        <div className="container">
          <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '40px', textAlign: 'center' }}>
            <div className="stat-item">
              <h3 style={{ fontSize: '3.5rem', fontWeight: 300, color: 'var(--color-primary)', margin: '0 0 10px' }}>1.2M</h3>
              <p style={{ fontSize: '1.1rem', color: '#475569', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '1px' }}>Litres Annual Capacity</p>
            </div>
            <div className="stat-item">
              <h3 style={{ fontSize: '3.5rem', fontWeight: 300, color: 'var(--color-primary)', margin: '0 0 10px' }}>8000+</h3>
              <p style={{ fontSize: '1.1rem', color: '#475569', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '1px' }}>Laboratories Served</p>
            </div>
            <div className="stat-item">
              <h3 style={{ fontSize: '3.5rem', fontWeight: 300, color: 'var(--color-primary)', margin: '0 0 10px' }}>1500+</h3>
              <p style={{ fontSize: '1.1rem', color: '#475569', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '1px' }}>Enterprise Partners</p>
            </div>
            <div className="stat-item">
              <h3 style={{ fontSize: '3.5rem', fontWeight: 300, color: 'var(--color-primary)', margin: '0 0 10px' }}>18</h3>
              <p style={{ fontSize: '1.1rem', color: '#475569', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '1px' }}>Years Expertise</p>
            </div>
          </div>
        </div>
      </section>

      {/* Business Verticals (Like Tata Chemicals segments) */}
      <section className="section" style={{ padding: '100px 0', background: '#fff' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '60px', textAlign: 'left' }}>
            <h2 style={{ fontSize: '2.8rem', color: '#1e293b', fontWeight: 700, margin: 0 }}>Our Business Verticals</h2>
            <div style={{ width: '80px', height: '4px', background: 'var(--color-primary)', margin: '20px 0' }}></div>
          </div>
          <div className="grid-2" style={{ gap: '40px' }}>
            <div className="vertical-card" style={{ background: '#f8fafc', padding: '50px', border: '1px solid #e2e8f0', transition: 'all 0.3s ease' }}>
              <div style={{ fontSize: '3rem', marginBottom: '20px' }}>&#128300;</div>
              <h3 style={{ fontSize: '1.8rem', color: '#0f172a', margin: '0 0 20px', fontWeight: 600 }}>Hematology Solutions</h3>
              <p style={{ color: '#475569', marginBottom: '30px', fontSize: '1.1rem', lineHeight: '1.7' }}>Comprehensive reagents and advanced 3-part & 5-part analyzers designed for accurate blood analysis and cellular counting in high-throughput environments.</p>
              <Link href="/hematology-reagents" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '1.1rem' }}>
                Explore Hematology &rarr;
              </Link>
            </div>
            <div className="vertical-card" style={{ background: '#f8fafc', padding: '50px', border: '1px solid #e2e8f0', transition: 'all 0.3s ease' }}>
              <div style={{ fontSize: '3rem', marginBottom: '20px' }}>&#9879;</div>
              <h3 style={{ fontSize: '1.8rem', color: '#0f172a', margin: '0 0 20px', fontWeight: 600 }}>Clinical Chemistry</h3>
              <p style={{ color: '#475569', marginBottom: '30px', fontSize: '1.1rem', lineHeight: '1.7' }}>High-stability, precision biochemistry reagents covering lipid profiles, liver & kidney functions, and robust semi-automatic analyzers for diagnostic confidence.</p>
              <Link href="/products" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '1.1rem' }}>
                Explore Chemistry &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Global Impact Image Banner */}
      <section className="section" style={{ position: 'relative', height: '500px', display: 'flex', alignItems: 'center', backgroundImage: 'url(/assets/images/laboratory-2.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(15,23,42,0.95) 0%, rgba(15,23,42,0.4) 100%)' }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontSize: '3.5rem', margin: '0 0 24px', maxWidth: '700px', fontWeight: 800, lineHeight: '1.1', color: '#ffffff', textShadow: '0 2px 10px rgba(0,0,0,0.6)' }}>Committed to Quality<br/>& Sustainability</h2>
          <p style={{ fontSize: '1.3rem', maxWidth: '550px', opacity: 0.9, marginBottom: '40px', lineHeight: '1.6', color: '#ffffff', textShadow: '0 1px 8px rgba(0,0,0,0.6)' }}>Our automated manufacturing plant ensures consistent &gt;99% purity in every batch, strictly adhering to global quality benchmarks.</p>
          <Link href="/manufacturing" className="btn" style={{ background: 'var(--color-primary)', color: '#fff', padding: '16px 36px', fontSize: '1.1rem', fontWeight: 600, borderRadius: '0', border: 'none', textTransform: 'uppercase', letterSpacing: '1px' }}>View Manufacturing Setup</Link>
        </div>
      </section>
    </>
  );
}
