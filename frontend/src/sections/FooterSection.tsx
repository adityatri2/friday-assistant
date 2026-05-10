export default function FooterSection() {
  const cols = [
    {
      title: 'Product',
      links: ['Features', 'How It Works', 'Roadmap', 'Changelog'],
    },
    {
      title: 'Tech Stack',
      links: ['LiveKit WebRTC', 'Groq AI', 'Deepgram STT', 'LLaMA 3.1'],
    },
    {
      title: 'Resources',
      links: ['Documentation', 'GitHub', 'API Reference', 'Status'],
    },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand col */}
          <div>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.9rem',
              marginBottom: 16,
              color: 'var(--white)',
            }}>
              FRIDAY <span style={{ color: 'var(--cyan)' }}>/v1.0</span>
            </div>
            <p style={{
              fontSize: '0.85rem',
              color: 'var(--white-muted)',
              lineHeight: 1.7,
              maxWidth: 280,
            }}>
              Female Replacement Intelligent Digital Assistant Youth.
              Your real-time AI voice companion, running locally.
            </p>

            {/* Status badge */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              marginTop: 24,
              fontFamily: 'var(--font-mono)',
              fontSize: '0.6rem',
              color: '#4ade80',
              letterSpacing: '0.15em',
            }}>
              <span style={{
                width: 6, height: 6,
                borderRadius: '50%',
                background: '#4ade80',
                boxShadow: '0 0 6px #4ade80',
                display: 'inline-block',
              }} />
              ALL SYSTEMS NOMINAL
            </div>
          </div>

          {cols.map(col => (
            <div key={col.title}>
              <div className="footer-col-title">{col.title}</div>
              {col.links.map(l => (
                <a key={l} href="#" className="footer-link">{l}</a>
              ))}
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.6rem',
            color: 'var(--white-muted)',
            letterSpacing: '0.1em',
          }}>
            © 2026 F.R.I.D.A.Y. · Built with LiveKit + Groq + Deepgram
          </span>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.6rem',
            color: 'var(--white-muted)',
            letterSpacing: '0.1em',
          }}>
            India South · Neural Core Online
          </span>
        </div>
      </div>
    </footer>
  );
}
