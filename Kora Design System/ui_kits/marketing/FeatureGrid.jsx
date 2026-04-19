// FeatureGrid.jsx — 3-up feature cards with eyebrow labels
function FeatureGrid() {
  const items = [
    { eb: 'THE SHOW', title: 'Unfiltered conversations', body: 'No sponsor reads. No small talk. Just the mechanics of building something that matters.' },
    { eb: 'SHOW NOTES', title: 'Written to be useful', body: 'Every episode comes with a distilled read — the five things you can use on Monday morning.' },
    { eb: 'MEMBERSHIP', title: 'Go deeper with the room', body: 'Private Q&A, bonus episodes, and the operators-only community. Monthly.' }
  ];
  return (
    <section id="about" style={{padding: '120px 40px', maxWidth: 1200, margin: '0 auto'}}>
      <div style={{
        fontSize: 12, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase',
        color: 'var(--kora-cyan-400)', marginBottom: 16
      }}>What you'll get</div>
      <h2 style={{
        fontFamily: 'var(--font-display)', fontSize: 48, lineHeight: 1.1,
        letterSpacing: '-0.02em', fontWeight: 600, color: 'var(--fg-1)',
        maxWidth: 640, margin: '0 0 64px'
      }}>Three things. Every week. Done well.</h2>
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24
      }}>
        {items.map((it, i) => (
          <FeatureCard key={i} {...it} />
        ))}
      </div>
    </section>
  );
}

function FeatureCard({ eb, title, body }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        background: 'var(--bg-surface-2)',
        border: `1px solid ${hover ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.08)'}`,
        borderRadius: 16, padding: 28,
        boxShadow: hover
          ? '0 28px 60px -20px rgba(0,0,0,0.65), 0 8px 20px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.08)'
          : '0 12px 28px -8px rgba(0,0,0,0.55), 0 2px 6px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.06)',
        transform: hover ? 'translateY(-4px)' : 'none',
        transition: 'all 240ms cubic-bezier(0.22, 1, 0.36, 1)'
      }}>
      <div style={{
        fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase',
        color: 'var(--kora-cyan-400)', marginBottom: 16
      }}>{eb}</div>
      <h3 style={{
        fontFamily: 'var(--font-display)', fontSize: 24, lineHeight: 1.2, fontWeight: 600,
        color: 'var(--fg-1)', margin: '0 0 12px'
      }}>{title}</h3>
      <p style={{fontSize: 15, lineHeight: 1.6, color: 'var(--fg-2)', margin: 0}}>{body}</p>
    </div>
  );
}

window.FeatureGrid = FeatureGrid;
window.FeatureCard = FeatureCard;
