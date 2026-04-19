// HostHero.jsx — Andy portrait on warm-palette backdrop
function HostHero() {
  return (
    <section style={{
      padding: '56px 32px 40px',
      background: 'linear-gradient(180deg, #0f264d 0%, #041328 100%)',
      position: 'relative', overflow: 'hidden'
    }}>
      <div style={{maxWidth: 1120, margin: '0 auto', display: 'grid', gridTemplateColumns: '280px 1fr', gap: 40, alignItems: 'center'}}>
        <div style={{position: 'relative'}}>
          <div style={{
            width: 260, height: 260, borderRadius: 20, overflow: 'hidden',
            backgroundImage: 'url(../../assets/andy-portrait.png)',
            backgroundSize: 'cover', backgroundPosition: 'center top',
            boxShadow: '0 28px 60px -20px rgba(0,0,0,0.65), 0 0 0 1px rgba(255,255,255,0.08)'
          }}></div>
          <div style={{
            position: 'absolute', left: -18, bottom: -14, padding: '8px 14px',
            background: 'var(--kora-tan-400)', color: '#3a1c10', borderRadius: 999,
            fontSize: 11, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase',
            boxShadow: '0 8px 20px rgba(0,0,0,0.4)'
          }}>Host · Andy</div>
        </div>
        <div>
          <div style={{
            fontSize: 12, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase',
            color: 'var(--kora-cyan-400)', marginBottom: 16
          }}>The Kora Podcast</div>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontSize: 56, lineHeight: 1.05,
            letterSpacing: '-0.025em', fontWeight: 700, margin: '0 0 20px', color: 'var(--fg-1)'
          }}>Conversations with <span style={{background: 'var(--grad-k)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>operators who ship.</span></h1>
          <p style={{fontSize: 18, lineHeight: 1.55, color: 'var(--fg-2)', maxWidth: 580, margin: '0 0 24px'}}>
            Every Tuesday, Andy sits down with a founder, designer, or engineer who built something real — and digs into the parts the tweets leave out.
          </p>
          <div style={{display: 'flex', gap: 10, flexWrap: 'wrap'}}>
            <Pill icon="apple">Apple Podcasts</Pill>
            <Pill icon="spotify">Spotify</Pill>
            <Pill icon="youtube">YouTube</Pill>
            <Pill icon="rss">RSS</Pill>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pill({ children }) {
  return (
    <a href="#" style={{
      padding: '8px 14px', background: 'rgba(255,255,255,0.06)',
      border: '1px solid rgba(255,255,255,0.14)', borderRadius: 999,
      color: 'var(--fg-1)', fontSize: 13, fontWeight: 500, textDecoration: 'none',
      display: 'inline-flex', alignItems: 'center', gap: 6
    }}>{children}</a>
  );
}

window.HostHero = HostHero;
window.Pill = Pill;
