const ProductGlyph = ({ glyph, accent = '#0F1B3D' }) => {
  const props = { viewBox: '0 0 200 200', fill: 'none', width: '100%', height: '100%' };
  const stroke = '#0F1B3D';

  switch (glyph) {
    case 'tomato':
      return (
        <svg {...props}>
          <circle cx="100" cy="115" r="55" fill={accent} />
          <circle cx="80" cy="100" r="12" fill="white" opacity="0.4" />
          <path d="M85 60 q5 -10 15 -8 q-3 5 -8 12 q12 -10 22 -5 q-8 6 -16 14 q14 -4 18 4 q-10 2 -22 6" fill="#5DA158" />
          <path d="M100 55 v15" stroke="#3a6628" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'baguette':
      return (
        <svg {...props}>
          <g transform="rotate(-20 100 100)">
            <ellipse cx="100" cy="100" rx="80" ry="22" fill={accent} />
            <ellipse cx="100" cy="98" rx="80" ry="22" fill="none" stroke={stroke} strokeWidth="2" />
            {[-50, -25, 0, 25, 50].map((x) => (
              <path
                key={x}
                d={`M${100 + x} 80 q-8 8 -3 18 q5 8 13 0 q-5 -10 -10 -18`}
                fill="#9d6b3a"
                stroke={stroke}
                strokeWidth="1.5"
              />
            ))}
          </g>
        </svg>
      );
    case 'pasta':
      return (
        <svg {...props}>
          <ellipse cx="100" cy="135" rx="70" ry="18" fill="white" stroke={stroke} strokeWidth="2.5" />
          <ellipse cx="100" cy="130" rx="70" ry="18" fill="white" stroke={stroke} strokeWidth="2.5" />
          {[
            [70, 90, -20],
            [100, 80, 15],
            [130, 95, -10],
            [85, 110, 5],
            [115, 115, -5],
            [100, 100, 30],
          ].map(([cx, cy, r], i) => (
            <g key={i} transform={`rotate(${r} ${cx} ${cy})`}>
              <ellipse cx={cx} cy={cy} rx="14" ry="6" fill={accent} stroke={stroke} strokeWidth="1.5" />
              <path d={`M${cx - 12} ${cy - 2} q4 -4 12 0 q8 4 12 0`} stroke={stroke} strokeWidth="1" fill="none" />
            </g>
          ))}
        </svg>
      );
    case 'milk':
      return (
        <svg {...props}>
          <path
            d="M75 50 l50 0 l5 15 l0 90 a8 8 0 0 1 -8 8 l-44 0 a8 8 0 0 1 -8 -8 l0 -90 z"
            fill="white"
            stroke={stroke}
            strokeWidth="2.5"
          />
          <rect x="78" y="95" width="44" height="38" fill={accent} />
          <text x="100" y="120" textAnchor="middle" fill="white" fontSize="14" fontWeight="700" fontFamily="Space Grotesk">
            MAM
          </text>
          <circle cx="92" cy="73" r="2" fill={stroke} />
          <circle cx="100" cy="73" r="2" fill={stroke} />
          <circle cx="108" cy="73" r="2" fill={stroke} />
        </svg>
      );
    case 'avocado':
      return (
        <svg {...props}>
          <g transform="translate(-15 0)">
            <ellipse cx="80" cy="115" rx="42" ry="55" fill="#5DA158" stroke={stroke} strokeWidth="2.5" />
            <ellipse cx="80" cy="115" rx="32" ry="42" fill="#C7E095" />
            <circle cx="80" cy="115" r="18" fill="#7d4f1e" />
          </g>
          <g transform="translate(35 0) rotate(15 130 100)">
            <ellipse cx="130" cy="115" rx="42" ry="55" fill="#5DA158" stroke={stroke} strokeWidth="2.5" />
          </g>
        </svg>
      );
    case 'juice':
      return (
        <svg {...props}>
          <path
            d="M65 60 l70 0 l-5 110 a8 8 0 0 1 -8 8 l-44 0 a8 8 0 0 1 -8 -8 z"
            fill="white"
            stroke={stroke}
            strokeWidth="2.5"
          />
          <path d="M68 95 l64 0 l-3 65 a6 6 0 0 1 -6 6 l-46 0 a6 6 0 0 1 -6 -6 z" fill={accent} />
          <rect x="80" y="40" width="40" height="22" rx="3" fill={stroke} />
          <circle cx="100" cy="125" r="3" fill="white" opacity="0.5" />
          <circle cx="115" cy="140" r="2.5" fill="white" opacity="0.5" />
          <circle cx="88" cy="145" r="2" fill="white" opacity="0.5" />
        </svg>
      );
    case 'cheese':
      return (
        <svg {...props}>
          <path d="M30 120 l140 -50 l0 60 l-140 30 z" fill={accent} stroke={stroke} strokeWidth="2.5" />
          <path d="M30 120 l140 -50" stroke={stroke} strokeWidth="2.5" />
          <ellipse cx="80" cy="120" rx="6" ry="4" fill={stroke} />
          <ellipse cx="120" cy="115" rx="5" ry="3.5" fill={stroke} />
          <ellipse cx="100" cy="135" rx="4" ry="3" fill={stroke} />
          <ellipse cx="140" cy="125" rx="4" ry="3" fill={stroke} />
        </svg>
      );
    case 'egg':
      return (
        <svg {...props}>
          {[
            [70, 120],
            [100, 100],
            [130, 120],
            [85, 140],
            [115, 140],
          ].map(([cx, cy], i) => (
            <ellipse key={i} cx={cx} cy={cy} rx="22" ry="28" fill="white" stroke={stroke} strokeWidth="2.5" />
          ))}
          <ellipse cx="100" cy="100" rx="22" ry="28" fill="#FFF8E1" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="100" cy="100" r="50" fill={accent} />
        </svg>
      );
  }
};

export default ProductGlyph;
