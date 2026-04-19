// EpisodeList.jsx — vertical list of episode rows
const KORA_EPISODES = [
  { n: '042', title: 'How Andy sold his first company', desc: 'The email. The term sheet. The night before the close.', dur: '58:12', date: 'Oct 15' },
  { n: '041', title: 'Pricing is a mirror for your customer', desc: 'With Mara L. on how price shapes who shows up.', dur: '1:04:30', date: 'Oct 08' },
  { n: '040', title: 'The hiring bar nobody writes down', desc: 'With Kenji R. on gut-feel and the five-minute test.', dur: '47:05', date: 'Oct 01' },
  { n: '039', title: 'Why your second year is the hardest', desc: 'Solo. On the dip, the doubt, and what actually got me through.', dur: '52:40', date: 'Sep 24' },
  { n: '038', title: 'Shipping when you have no audience', desc: 'With Paulo A. on building in public for the right reason.', dur: '1:12:18', date: 'Sep 17' },
  { n: '037', title: "Why you're not a team of one", desc: 'On the hidden network behind every so-called solo founder.', dur: '39:22', date: 'Sep 10' }
];

function EpisodeList({ query, nowPlaying, onPlay }) {
  const filtered = KORA_EPISODES.filter(e =>
    !query || (e.title + ' ' + e.desc).toLowerCase().includes(query.toLowerCase())
  );
  return (
    <section style={{padding: '56px 32px 140px', maxWidth: 1120, margin: '0 auto'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 24}}>
        <h2 style={{fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 600, color: 'var(--fg-1)', margin: 0}}>All episodes</h2>
        <div style={{fontSize: 13, color: 'var(--fg-3)', fontFamily: 'var(--font-mono)'}}>
          {filtered.length} / {KORA_EPISODES.length}
        </div>
      </div>
      <ul style={{listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8}}>
        {filtered.map(ep => (
          <EpisodeRow key={ep.n} {...ep} active={nowPlaying === ep.n} onPlay={() => onPlay(ep)} />
        ))}
        {filtered.length === 0 && (
          <li style={{padding: 48, textAlign: 'center', color: 'var(--fg-3)'}}>Nothing here yet. Try a different search.</li>
        )}
      </ul>
    </section>
  );
}

function EpisodeRow({ n, title, desc, dur, date, active, onPlay }) {
  const [hover, setHover] = React.useState(false);
  return (
    <li
      onClick={onPlay}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'grid', gridTemplateColumns: '60px 56px 1fr auto auto', gap: 20, alignItems: 'center',
        padding: '16px 20px',
        background: active ? 'rgba(5,108,242,0.1)' : hover ? 'rgba(255,255,255,0.03)' : 'transparent',
        border: `1px solid ${active ? 'rgba(5,242,242,0.3)' : hover ? 'rgba(255,255,255,0.08)' : 'transparent'}`,
        borderRadius: 14, cursor: 'pointer',
        transition: 'all 160ms var(--ease-out)'
      }}>
      <div style={{fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--fg-3)', letterSpacing: '0.06em'}}>#{n}</div>
      <button
        onClick={(e) => { e.stopPropagation(); onPlay(); }}
        style={{
          width: 44, height: 44, borderRadius: '50%', border: 'none', cursor: 'pointer',
          background: active ? 'var(--kora-cyan-400)' : (hover ? 'var(--grad-k)' : 'rgba(255,255,255,0.08)'),
          color: active ? '#041328' : '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: active ? 'var(--shadow-glow)' : 'none',
          transition: 'all 160ms var(--ease-out)'
        }}>
        {active
          ? <svg width="12" height="12" viewBox="0 0 24 24" fill="#041328"><rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/></svg>
          : <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4l14 8-14 8z"/></svg>}
      </button>
      <div style={{minWidth: 0}}>
        <div style={{fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 600, color: 'var(--fg-1)', marginBottom: 2, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap'}}>{title}</div>
        <div style={{fontSize: 13, color: 'var(--fg-2)', lineHeight: 1.45}}>{desc}</div>
      </div>
      <div style={{fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg-3)'}}>{date}</div>
      <div style={{fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg-2)', fontVariantNumeric: 'tabular-nums'}}>{dur}</div>
    </li>
  );
}

window.KORA_EPISODES = KORA_EPISODES;
window.EpisodeList = EpisodeList;
window.EpisodeRow = EpisodeRow;
