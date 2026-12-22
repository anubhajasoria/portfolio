// A static illustration for the portfolio. All three dimensions use 20 units per foot.
export default function RugComparison() {
  return (
    <figure className="rug-comparison">
      <figcaption>
        <h2>Will it fit my living room?</h2>
        <p>On the <a href="https://mohinicreations.com/">Mohini Creations store</a>, you can browse rugs by pattern and material. I wanted to explore another starting point. What if you know the size of your sofa, but have no idea what a dhurrie is?</p>
        <p>In my private redesign concept, you can change the rug size under a seven-foot sofa, see the measurements in feet and centimetres, then browse rugs in that size. Here are two of those choices, drawn to the same scale.</p>
      </figcaption>
      <div className="rug-pair">
        {[{ width: 9, depth: 6, caption: "Front legs on the rug" }, { width: 10, depth: 8, caption: "The whole sofa on the rug" }].map(({ width, depth, caption }) => (
          <div key={width}>
            <svg viewBox="0 0 240 200" aria-hidden="true">
              <rect x={120-width*10} y={180-depth*20} width={width*20} height={depth*20} fill="#a44137" rx="2"/>
              <rect x={126-width*10} y={186-depth*20} width={width*20-12} height={depth*20-12} fill="none" stroke="#ffd790" strokeWidth="2"/>
              {[-2,-1,0,1,2].map(i => <path key={i} transform={`translate(${120+i*30} 131)`} d="M0 -18 L12 0 L0 18 L-12 0 Z M0 -6 L4 0 L0 6 L-4 0 Z" fill="#fff4e4" fillRule="evenodd"/>)}
              <g stroke="#1e2a5a" strokeWidth="2" fill="#fffaf1">
                <rect x="50" y="30" width="140" height="60" rx="9"/>
                <path d="M62 90V44H178V90M101 44V90M139 44V90" fill="none"/>
              </g>
            </svg>
            <strong>{depth} × {width} ft</strong>
            <span>{caption}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}
