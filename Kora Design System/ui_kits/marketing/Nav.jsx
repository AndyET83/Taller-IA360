// Nav.jsx — sticky top nav, transparent → blurred on scroll
function Nav() {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const navStyle = {
    position: 'sticky', top: 0, zIndex: 50,
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '18px 40px', height: 72, boxSizing: 'border-box',
    background: scrolled ? 'rgba(8, 27, 56, 0.72)' : 'transparent',
    backdropFilter: scrolled ? 'blur(16px)' : 'none',
    WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
    borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent',
    transition: 'all 240ms cubic-bezier(0.22, 1, 0.36, 1)'
  };
  const linkStyle = {
    color: 'var(--fg-2)', textDecoration: 'none', fontSize: 14, fontWeight: 500,
    padding: '8px 12px', borderRadius: 8, transition: 'color 140ms var(--ease-out)'
  };
  return (
    <nav style={navStyle}>
      <a href="#" style={{display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none'}}>
        <img src="../../assets/kora-k-mark.jpg" alt="" style={{width: 36, height: 36, borderRadius: 8}} />
        <span style={{fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--fg-1)', letterSpacing: '-0.02em'}}>Kora</span>
      </a>
      <div style={{display: 'flex', gap: 4, alignItems: 'center'}}>
        <a href="#episodes" style={linkStyle}>Episodes</a>
        <a href="#about" style={linkStyle}>About</a>
        <a href="#notes" style={linkStyle}>Show notes</a>
        <a href="#join" style={linkStyle}>Membership</a>
      </div>
      <div style={{display: 'flex', gap: 10, alignItems: 'center'}}>
        <a href="#" style={linkStyle}>Sign in</a>
        <KoraButton variant="primary">Start listening →</KoraButton>
      </div>
    </nav>
  );
}

function KoraButton({ children, variant = 'primary', onClick }) {
  const [hover, setHover] = React.useState(false);
  const base = {
    fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 14,
    padding: '10px 18px', borderRadius: 12, border: 'none', cursor: 'pointer',
    display: 'inline-flex', alignItems: 'center', gap: 8,
    transition: 'all 200ms cubic-bezier(0.22, 1, 0.36, 1)'
  };
  const styles = {
    primary: {
      ...base,
      background: hover ? 'var(--kora-blue-400)' : 'var(--kora-blue-500)',
      color: '#fff',
      boxShadow: hover
        ? 'inset 0 1px 0 rgba(255,255,255,0.1), 0 0 0 1px rgba(5,242,242,0.25), 0 0 28px rgba(7,152,242,0.4)'
        : 'inset 0 1px 0 rgba(255,255,255,0.1), 0 4px 16px rgba(5,108,242,0.35)'
    },
    grad: {
      ...base,
      background: 'var(--grad-k)',
      color: '#041328',
      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.25), 0 0 28px rgba(7,152,242,0.35)'
    },
    ghost: {
      ...base,
      background: hover ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.06)',
      color: 'var(--fg-1)',
      border: '1px solid rgba(255,255,255,0.14)'
    }
  };
  return (
    <button style={styles[variant] || styles.primary}
            onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
            onClick={onClick}>
      {children}
    </button>
  );
}

window.Nav = Nav;
window.KoraButton = KoraButton;
