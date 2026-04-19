// NowPlayingBar.jsx — sticky bottom player
function NowPlayingBar({ episode, onClose }) {
  const [progress, setProgress] = React.useState(0.32);
  if (!episode) return null;
  return (
    <div style={{
      position: 'fixed', left: 16, right: 16, bottom: 16, zIndex: 60,
      background: 'rgba(15,38,77,0.92)', backdropFilter: 'blur(20px)',
      border: '1px solid rgba(255,255,255,0.14)', borderRadius: 18,
      boxShadow: '0 28px 60px -20px rgba(0,0,0,0.7), var(--shadow-glow)',
      padding: 12, display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: 16, alignItems: 'center'
    }}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12, minWidth: 0, maxWidth: 360}}>
        <div style={{
          width: 52, height: 52, borderRadius: 10,
          backgroundImage: 'url(../../assets/kora-k-mark.jpg)', backgroundSize: 'cover',
          flex: '0 0 52px'
        }}></div>
        <div style={{minWidth: 0}}>
          <div style={{fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--kora-cyan-400)'}}>EP {episode.n} · Now playing</div>
          <div style={{fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 600, color: 'var(--fg-1)', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap'}}>{episode.title}</div>
        </div>
      </div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
        <div style={{display: 'flex', gap: 16, justifyContent: 'center', alignItems: 'center'}}>
          <IconBtn><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E8EEF7" strokeWidth="1.8"><polygon points="19 20 9 12 19 4 19 20"/><line x1="5" y1="19" x2="5" y2="5"/></svg></IconBtn>
          <button style={{
            width: 44, height: 44, borderRadius: '50%', border: 'none', cursor: 'pointer',
            background: 'var(--grad-k)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: 'var(--shadow-glow)'
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#041328"><rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/></svg>
          </button>
          <IconBtn><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E8EEF7" strokeWidth="1.8"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg></IconBtn>
        </div>
        <div style={{display: 'flex', gap: 10, alignItems: 'center'}}>
          <span style={{fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-3)', width: 36, textAlign: 'right'}}>18:47</span>
          <div
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              setProgress((e.clientX - rect.left) / rect.width);
            }}
            style={{flex: 1, height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 999, cursor: 'pointer', position: 'relative'}}>
            <div style={{width: `${progress * 100}%`, height: '100%', background: 'var(--grad-k)', borderRadius: 999}}></div>
            <div style={{position: 'absolute', left: `${progress * 100}%`, top: '50%', transform: 'translate(-50%, -50%)', width: 12, height: 12, borderRadius: '50%', background: '#fff', boxShadow: '0 0 0 2px var(--kora-cyan-400)'}}></div>
          </div>
          <span style={{fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-3)', width: 36}}>{episode.dur}</span>
        </div>
      </div>
      <button onClick={onClose} style={{background: 'transparent', border: 'none', color: 'var(--fg-3)', cursor: 'pointer', padding: 8}}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M18 6L6 18M6 6l12 12"/></svg>
      </button>
    </div>
  );
}

function IconBtn({ children }) {
  return <button style={{background: 'transparent', border: 'none', cursor: 'pointer', padding: 6, borderRadius: 8, display: 'flex'}}>{children}</button>;
}

window.NowPlayingBar = NowPlayingBar;
window.IconBtn = IconBtn;
