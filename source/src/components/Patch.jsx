// Cloth badges, like the ones hikers sew on a bag. Each one is drawn for its certificate.
const round = <circle cx="60" cy="60" r="52" />
const hexagon = <path d="M60 6 L107 32 V88 L60 114 L13 88 V32 Z" strokeLinejoin="round" />
const arch = <path d="M12 60 A48 48 0 0 1 108 60 V98 Q108 108 98 108 H22 Q12 108 12 98 Z" />
const square = <rect x="10" y="10" width="100" height="100" rx="22" />

const patches = {
  nova: {
    shape: round,
    cloth: '#43307c',
    edge: '#ffc62e',
    art: (
      <>
        <path d="M60 16l6.5 23.5 21-12.5-12.5 21L98.5 54.5 75 61l12.5 21-21-12.5L60 93l-6.5-23.5-21 12.5L45 61 21.5 54.5 45 48 32.5 27l21 12.5z" fill="#ffc62e" />
        <circle cx="60" cy="54.5" r="11" fill="#fff4df" />
        <path d="M0 120V96l24-20 17 15 21-22 24 23 14-11 20 17v22z" fill="#8d74d6" />
        <path d="M62 69l24 23-14 4-10 24H40l12-26z" fill="#6a53b3" />
      </>
    ),
  },
  talk: {
    shape: square,
    cloth: '#2a9bdc',
    edge: '#fff4df',
    art: (
      <>
        <path d="M24 34q0-10 10-10h38q10 0 10 10v18q0 10-10 10H48L34 74V62q-10 0-10-10z" fill="#fff4df" />
        <path d="M96 58q0-9-9-9H88v5q0 14-14 14H52v8q0 9 9 9h16l13 12V85q6-1 6-9z" fill="#ffc62e" />
        <path d="M36 37h34M36 48h22" stroke="#2a9bdc" strokeWidth="5" strokeLinecap="round" />
      </>
    ),
  },
  pair: {
    shape: round,
    cloth: '#fcb59a',
    edge: '#1b6d5a',
    art: (
      <>
        <circle cx="60" cy="44" r="20" fill="#fff4df" />
        <path d="M0 92q30-14 60-8t60-4v40H0z" fill="#2f8f77" />
        <path d="M42 26l15 24h-7l12 19h-8l11 19H19l11-19h-8l12-19h-7z" fill="#134f45" />
        <path d="M78 36l12 20h-6l10 16h-7l9 16H60l9-16h-7l10-16h-6z" fill="#23806a" />
      </>
    ),
  },
  plug: {
    shape: hexagon,
    cloth: '#e5482d',
    edge: '#ffd77a',
    art: (
      <>
        <path d="M0 92q26-4 40-22M120 30q-26 0-41 17" stroke="#ffc62e" strokeWidth="8" fill="none" strokeLinecap="round" />
        <rect x="40" y="26" width="40" height="68" rx="20" transform="rotate(38 60 60)" fill="none" stroke="#fff4df" strokeWidth="9" />
        <path d="M68.5 41.5L84 53.5" stroke="#7a2415" strokeWidth="9" strokeLinecap="round" />
      </>
    ),
  },
  day: {
    shape: arch,
    cloth: '#ffdf8a',
    edge: '#e5482d',
    art: (
      <>
        <g stroke="#ee7a36" strokeWidth="6" strokeLinecap="round">
          <path d="M60 22v8M33 33l5 6M87 33l-5 6M20 58h8M100 58h-8" />
        </g>
        <circle cx="60" cy="62" r="23" fill="#ee5434" />
        <path d="M60 49v14l9 5" stroke="#fff4df" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M0 88q34-20 62-6t58-6v44H0z" fill="#4cae4e" />
        <path d="M0 100q40-10 120 2v18H0z" fill="#2f8e53" />
      </>
    ),
  },
  shell: {
    shape: round,
    cloth: '#7fcde9',
    edge: '#5b68b8',
    art: (
      <>
        <path d="M0 84q30-8 60 0t60-2v40H0z" fill="#ffd694" />
        <path d="M30 84q-6-40 28-46 34-2 34 28 0 20-20 22-10 8-42-4z" fill="#fff0e6" />
        <path d="M34 82q0-32 26-36 23-1 23 20-1 15-16 15-13-1-13-13 1-9 10-9 7 1 6 8" stroke="#e2789a" strokeWidth="5.5" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  card: {
    shape: square,
    cloth: '#3aa35c',
    edge: '#c9ec8c',
    art: (
      <>
        <path d="M34 28h58v64H22V40z" fill="#fff4df" />
        <g fill="#14553c">
          {[
            [32, 48], [42, 60], [52, 48], [62, 72], [72, 60], [82, 48], [32, 72], [52, 72], [82, 72], [62, 40], [42, 80], [72, 80],
          ].map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x - 2.5} y={y - 4} width="5" height="8" rx="1" />
          ))}
        </g>
      </>
    ),
  },
}

export default function Patch({ art }) {
  const p = patches[art]
  return (
    <svg className="patch-art" viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <clipPath id={`cloth-${art}`}>{p.shape}</clipPath>
      </defs>
      <g fill={p.cloth}>{p.shape}</g>
      <g clipPath={`url(#cloth-${art})`}>{p.art}</g>
      <g fill="none" stroke={p.edge} strokeWidth="9">
        {p.shape}
      </g>
      <g fill="none" stroke="#00000047" strokeWidth="1.6" strokeDasharray="4 3.4">
        {p.shape}
      </g>
    </svg>
  )
}
