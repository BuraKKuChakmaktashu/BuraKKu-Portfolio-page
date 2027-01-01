/** Hero backdrop: a red sun setting behind the Istanbul skyline, over a neon grid. */
export default function Scene() {
  const stars = Array.from({ length: 60 }, (_, i) => ({
    x: (i * 397) % 1440,
    y: (i * 173) % 420,
    r: i % 7 === 0 ? 1.8 : 1,
  }));

  return (
    <div className="scene" aria-hidden="true">
      <svg className="sky" viewBox="0 0 1440 600" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="sun" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff5a45" />
            <stop offset="0.75" stopColor="#b8142a" />
          </linearGradient>
          <radialGradient id="glow">
            <stop offset="0.5" stopColor="#c3182b" stopOpacity="0.4" />
            <stop offset="1" stopColor="#c3182b" stopOpacity="0" />
          </radialGradient>
          <mask id="bands">
            <rect width="1440" height="600" fill="#fff" />
            {[372, 408, 442, 474, 504].map((y, i) => (
              <rect key={y} x="0" y={y} width="1440" height={5 + i * 3} fill="#000" />
            ))}
          </mask>
        </defs>
        {stars.map((s) => (
          <circle key={`${s.x}-${s.y}`} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity="0.45" />
        ))}
        <circle cx="720" cy="350" r="420" fill="url(#glow)" />
        <circle cx="720" cy="350" r="230" fill="url(#sun)" mask="url(#bands)" />

        {/* far shore */}
        <path
          fill="#1c0a0d"
          d="M0 600V556h60v-14h46v10h50v-22h34v18h70v-12h44v16h60v-26h30v20h74v-10h50v12h90v-14h40v10h84v-16h36v14h88v-8h60v12h70v-20h34v16h80v-10h52v14h62v-24h36v18h70v-8h48v14h72V600z"
        />
        {/* Galata Tower */}
        <g fill="#070304">
          <path d="M438 600V474h-5v-10h5v-24h-4v-8h6l25-62 25 62h6v8h-4v24h5v10h-5v126z" />
          <path d="M464 352h2v22h-2z" />
        </g>
        <g fill="#e8333a" opacity="0.75">
          <path d="M449 446h6v12h-6zM462 446h6v12h-6zM475 446h6v12h-6z" />
        </g>
        {/* mosque: dome, half domes, four minarets */}
        <g fill="#070304">
          <path d="M838 600v-62h16c2-20 16-32 34-34 6-34 32-54 62-58v-16h4v16c30 4 56 24 62 58 18 2 32 14 34 34h16v62z" />
          {[806, 846, 1050, 1090].map((x, i) => {
            const top = i === 0 || i === 3 ? 400 : 372;
            return (
              <path
                key={x}
                d={`M${x} 600V${top + 78}h-3v-7h3V${top + 40}h-2v-5h2L${x + 5} ${top}l5 ${35}h2v5h-2v31h3v7h-3V600z`}
              />
            );
          })}
        </g>
        {/* near rooftops */}
        <path
          fill="#050505"
          d="M0 600v-28h90l20-14 20 14h110v-16h64v12h90l24-16 24 16h120v-10h70v14h130l18-12 18 12h120v-8h80v10h130l22-14 22 14h118v-12h60v10h110V600z"
        />
      </svg>
      <div className="floor">
        <div className="grid" />
      </div>
      <div className="scanlines" />
    </div>
  );
}
