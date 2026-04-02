import Link from "next/link";

export default function BlogList() {
  return (
    <>
      <section style={{ paddingTop: '180px', paddingBottom: '40px', backgroundColor: '#ffffff' }}>
        <div className="container">
          <h1 style={{ fontSize: '4.8rem', fontWeight: 300, color: 'var(--color-primary)', letterSpacing: '-1.5px', maxWidth: '800px', lineHeight: '1.05', marginBottom: '60px' }}>
            News &amp; Media
          </h1>
          <div style={{ display: 'flex', gap: '32px', borderBottom: '1px solid #e5e7eb' }}>
            <span style={{ fontSize: '1.05rem', fontWeight: 500, color: 'var(--color-primary)', borderBottom: '2px solid var(--color-primary)', paddingBottom: '12px', marginBottom: '-1px', cursor: 'pointer' }}>Latest Updates</span>
            <span style={{ fontSize: '1.05rem', fontWeight: 400, color: 'var(--color-gray)', paddingBottom: '12px', cursor: 'pointer' }}>Press Releases</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="empty-page">
            <div>
              <div style={{ fontSize: '4rem', marginBottom: '16px', opacity: 0.3 }}>&#128221;</div>
              <h2>Coming Soon</h2>
              <p>We're working on bringing you insightful articles about diagnostics, healthcare, and our latest innovations. Stay tuned!</p>
              <Link href="/" className="btn btn-primary" style={{ marginTop: '24px' }}>Back to Home</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
