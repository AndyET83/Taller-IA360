// CTASection.jsx + Footer.jsx
function CTASection() {
  return (
    <section id="join" style={{padding: '40px 40px 120px'}}>
      <div style={{
        maxWidth: 1120, margin: '0 auto',
        background: 'var(--grad-k)',
        borderRadius: 32, padding: '64px 56px',
        position: 'relative', overflow: 'hidden',
        boxShadow: '0 40px 80px -24px rgba(5,108,242,0.5), inset 0 1px 0 rgba(255,255,255,0.3)'
      }}>
        <div style={{
          position: 'absolute', right: -80, top: -80, width: 360, height: 360,
          backgroundImage: 'url(../../assets/kora-k-mark.jpg)', backgroundSize: 'cover',
          opacity: 0.2, borderRadius: 48, mixBlendMode: 'overlay'
        }}></div>
        <div style={{position: 'relative', zIndex: 2, maxWidth: 560}}>
          <div style={{
            fontSize: 12, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase',
            color: '#041328', marginBottom: 16, opacity: 0.7
          }}>Membership</div>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontSize: 44, lineHeight: 1.05,
            letterSpacing: '-0.02em', fontWeight: 700, color: '#041328',
            margin: '0 0 20px'
          }}>Get the bonus episodes, the room, and the read-through.</h2>
          <p style={{
            fontSize: 17, lineHeight: 1.55, color: 'rgba(4,19,40,0.8)',
            margin: '0 0 32px'
          }}>One subscription. Monthly. Cancel anytime.</p>
          <button style={{
            padding: '14px 28px', borderRadius: 12, border: 'none',
            background: '#041328', color: '#fff', fontSize: 15, fontWeight: 600,
            cursor: 'pointer', fontFamily: 'var(--font-sans)',
            boxShadow: '0 8px 20px rgba(2,14,38,0.4)'
          }}>Join Kora — $12 / month</button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{
      background: 'var(--bg-deep)', padding: '80px 40px 40px',
      borderTop: '1px solid var(--border-1)'
    }}>
      <div style={{maxWidth: 1200, margin: '0 auto'}}>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(80px, 16vw, 220px)',
          fontWeight: 800, letterSpacing: '-0.04em',
          background: 'var(--grad-k)', WebkitBackgroundClip: 'text', backgroundClip: 'text',
          color: 'transparent', WebkitTextFillColor: 'transparent',
          lineHeight: 0.9, marginBottom: 48
        }}>Kora</div>
        <div style={{
          display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: 32,
          paddingTop: 40, borderTop: '1px solid var(--border-1)'
        }}>
          <div>
            <p style={{color: 'var(--fg-2)', fontSize: 14, lineHeight: 1.6, margin: 0, maxWidth: 320}}>
              The podcast and playbook for operators who do the work. Hosted by Andy.
            </p>
          </div>
          <FooterCol title="Show" links={['Episodes', 'Show notes', 'Guests', 'RSS']} />
          <FooterCol title="Kora" links={['About', 'Membership', 'Press', 'Contact']} />
          <FooterCol title="Elsewhere" links={['Apple Podcasts', 'Spotify', 'YouTube', 'Overcast']} />
        </div>
        <div style={{
          marginTop: 48, paddingTop: 24, borderTop: '1px solid var(--border-1)',
          display: 'flex', justifyContent: 'space-between',
          fontSize: 13, color: 'var(--fg-3)'
        }}>
          <span>© Kora, 2026</span>
          <span>New episode every Tuesday</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <div style={{
        fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase',
        color: 'var(--fg-3)', marginBottom: 14
      }}>{title}</div>
      <ul style={{listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10}}>
        {links.map(l => (
          <li key={l}><a href="#" style={{
            color: 'var(--fg-1)', textDecoration: 'none', fontSize: 14
          }}>{l}</a></li>
        ))}
      </ul>
    </div>
  );
}

window.CTASection = CTASection;
window.Footer = Footer;
window.FooterCol = FooterCol;
