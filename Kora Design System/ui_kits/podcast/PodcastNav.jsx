// PodcastNav.jsx
function PodcastNav({ query, setQuery }) {
  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 50,
      display: 'flex', alignItems: 'center', gap: 20,
      padding: '16px 32px', height: 68, boxSizing: 'border-box',
      background: 'rgba(8,27,56,0.72)', backdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(255,255,255,0.08)'
    }}>
      <a href="#" style={{display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none'}}>
        <img src="../../assets/kora-k-mark.jpg" alt="" style={{width: 32, height: 32, borderRadius: 7}} />
        <span style={{fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: 'var(--fg-1)', letterSpacing: '-0.02em'}}>Kora</span>
        <span style={{fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--kora-cyan-400)', marginLeft: 10}}>Podcast</span>
      </a>
      <div style={{flex: 1, maxWidth: 420, marginLeft: 'auto', position: 'relative'}}>
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search episodes…"
          style={{
            width: '100%', boxSizing: 'border-box',
            padding: '10px 14px 10px 38px',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.14)',
            borderRadius: 10, color: 'var(--fg-1)',
            fontFamily: 'var(--font-sans)', fontSize: 14, outline: 'none'
          }} />
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7A8AA3" strokeWidth="1.8"
             style={{position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)'}}>
          <circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
      </div>
      <a href="#" style={{color: 'var(--fg-2)', textDecoration: 'none', fontSize: 14, fontWeight: 500}}>RSS</a>
    </nav>
  );
}

window.PodcastNav = PodcastNav;
