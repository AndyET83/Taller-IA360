// Hero.jsx — large display headline, gradient word, K-watermark
function Hero() {
  const wrapStyle = {
    position: 'relative', padding: '120px 40px 140px',
    background: 'var(--grad-hero-bg)', overflow: 'hidden',
    textAlign: 'center', minHeight: 620, boxSizing: 'border-box'
  };
  const haloStyle = {
    position: 'absolute', inset: 0, background: 'var(--grad-halo)', pointerEvents: 'none'
  };
  const markStyle = {
    position: 'absolute', right: '-60px', bottom: '-80px', width: 420, height: 420,
    backgroundImage: 'url(../../assets/kora-k-mark.jpg)', backgroundSize: 'cover',
    opacity: 0.12, borderRadius: 48, filter: 'blur(1px)'
  };
  return (
    <section style={wrapStyle}>
      <div style={haloStyle}></div>
      <div style={markStyle}></div>
      <div style={{position: 'relative', zIndex: 2, maxWidth: 980, margin: '0 auto'}}>
        <div style={{
          fontSize: 12, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase',
          color: 'var(--kora-cyan-400)', marginBottom: 24
        }}>
          KORA · Season 03 · New episode every Tuesday
        </div>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(48px, 7vw, 96px)',
          lineHeight: 1.03, letterSpacing: '-0.025em',
          fontWeight: 700, margin: '0 0 28px', color: 'var(--fg-1)'
        }}>
          Build a life <span style={{
            background: 'var(--grad-k)', WebkitBackgroundClip: 'text', backgroundClip: 'text',
            color: 'transparent', WebkitTextFillColor: 'transparent'
          }}>people listen to.</span>
        </h1>
        <p style={{
          fontFamily: 'var(--font-sans)', fontSize: 20, lineHeight: 1.55,
          color: 'var(--fg-2)', maxWidth: 620, margin: '0 auto 40px'
        }}>
          The podcast and playbook for operators who do the work. Hosted by Andy.
        </p>
        <div style={{display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap'}}>
          <KoraButton variant="grad">▶ &nbsp; Play the latest episode</KoraButton>
          <KoraButton variant="ghost">Read the show notes →</KoraButton>
        </div>
      </div>
    </section>
  );
}

window.Hero = Hero;
