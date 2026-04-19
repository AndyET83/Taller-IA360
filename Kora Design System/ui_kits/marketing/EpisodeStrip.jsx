// EpisodeStrip.jsx — horizontal scroll of episode tiles
function EpisodeStrip() {
  const eps = [
    { n: '042', title: 'How Andy sold his first company', dur: '58 min', guest: 'Solo' },
    { n: '041', title: 'Pricing is a mirror for your customer', dur: '1h 04m', guest: 'with Mara L.' },
    { n: '040', title: 'The hiring bar nobody writes down', dur: '47 min', guest: 'with Kenji R.' },
    { n: '039', title: 'Why your second year is the hardest', dur: '52 min', guest: 'Solo' },
    { n: '038', title: 'Shipping when you have no audience', dur: '1h 12m', guest: 'with Paulo A.' }
  ];
  const [playing, setPlaying] = React.useState(null);
  return (
    <section id="episodes" style={{padding: '80px 0 120px'}}>
      <div style={{maxWidth: 1200, margin: '0 auto', padding: '0 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32}}>
        <div>
          <div style={{
            fontSize: 12, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase',
            color: 'var(--kora-cyan-400)', marginBottom: 10
          }}>Latest drops</div>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontSize: 40, lineHeight: 1.1,
            letterSpacing: '-0.02em', fontWeight: 600, color: 'var(--fg-1)', margin: 0
          }}>Recent episodes</h2>
        </div>
        <a href="#" style={{color: 'var(--kora-cyan-400)', textDecoration: 'none', fontSize: 14, fontWeight: 500}}>
          See all 42 episodes →
        </a>
      </div>
      <div style={{
        display: 'flex', gap: 20, padding: '0 40px', overflowX: 'auto',
        scrollbarWidth: 'none', msOverflowStyle: 'none'
      }}>
        {eps.map((ep, i) => (
          <EpisodeCard key={i} {...ep} playing={playing === i} onPlay={() => setPlaying(playing === i ? null : i)} />
        ))}
      </div>
    </section>
  );
}

function EpisodeCard({ n, title, dur, guest, playing, onPlay }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        flex: '0 0 320px',
        background: 'linear-gradient(180deg, #0f264d 0%, #081b38 100%)',
        border: `1px solid ${hover || playing ? 'rgba(5,242,242,0.4)' : 'rgba(255,255,255,0.08)'}`,
        borderRadius: 16, padding: 20, cursor: 'pointer',
        boxShadow: playing ? 'var(--shadow-glow)' : 'var(--shadow-md)',
        transform: hover ? 'translateY(-4px)' : 'none',
        transition: 'all 240ms var(--ease-out)'
      }}>
      <div style={{
        width: '100%', aspectRatio: '1/1', borderRadius: 10,
        backgroundImage: 'url(../../assets/kora-k-mark.jpg)', backgroundSize: 'cover',
        marginBottom: 16, position: 'relative'
      }}>
        <button onClick={(e) => { e.stopPropagation(); onPlay(); }} style={{
          position: 'absolute', right: 12, bottom: 12,
          width: 48, height: 48, borderRadius: '50%', border: 'none',
          background: playing ? 'var(--kora-cyan-400)' : 'var(--grad-k)',
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: 'var(--shadow-glow)'
        }}>
          {playing ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#041328"><rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/></svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#041328"><path d="M6 4l14 8-14 8z"/></svg>
          )}
        </button>
      </div>
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.18em',
        textTransform: 'uppercase', color: 'var(--kora-cyan-400)', marginBottom: 6
      }}>Episode {n} · {dur}</div>
      <h3 style={{
        fontFamily: 'var(--font-display)', fontSize: 18, lineHeight: 1.25, fontWeight: 600,
        color: 'var(--fg-1)', margin: '0 0 6px', textWrap: 'pretty'
      }}>{title}</h3>
      <div style={{fontSize: 13, color: 'var(--fg-3)'}}>{guest}</div>
    </div>
  );
}

window.EpisodeStrip = EpisodeStrip;
window.EpisodeCard = EpisodeCard;
