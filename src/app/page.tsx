export default function Home() {
  return (
    <section className="launch" aria-labelledby="page-title">
      <div className="launch-shell">
        <div className="launch-topline">
          <p className="brand">THEYSIX <span>/ SMP</span></p>
          <p className="topline-detail">SURVIVAL <span aria-hidden="true">·</span> A NEW WORLD</p>
        </div>
        <div className="launch-main">
          <div className="launch-copy">
            <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" /> THE NEXT CHAPTER</p>
            <h1 id="page-title">COMING<br /><span>SOON</span><i>.</i></h1>
            <p className="lede">Survive with your team.<br />Build your way to the top.</p>
          </div>
          <div className="world-mark" aria-hidden="true">
            <div className="world-mark-frame frame-one" />
            <div className="world-mark-frame frame-two" />
            <div className="world-mark-core"><img src="/ts-glyph.png" alt="" /></div>
            <span className="mark-coordinate mark-coordinate-top">X / 06</span>
            <span className="mark-coordinate mark-coordinate-bottom">WORLD 01</span>
          </div>
        </div>
        <div className="launch-bottomline">
          <p><span className="status-dot" aria-hidden="true" /> WORLD IN PREPARATION</p>
          <p>THEYSIX SURVIVAL <span className="bottomline-index">/ 001</span></p>
        </div>
      </div>
    </section>
  );
}
