import type { Firm } from "../lib/mail";
const paths = {
  play: "M7 4L20 12L7 20Z",
  download: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  info: "M12 11v6m0-10v.2M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0",
  clock: "M3 4v5h5M3 9a9.4 9.4 0 1 1 .4 7M12 7v5l3 2",
  back: "M19 12H5m6-6-6 6 6 6",
  close: "M6 6l12 12M6 18 18 6",
  search: "M20 20l-5-5M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0",
  next: "M9 6l6 6-6 6",
  arrow: "M3 12h17m-6-6 6 6-6 6",
  stop: "M5 5l14 14M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0",
  check: "M4 12l5 5L20 6",
  mail: "M3 5h18v14H3zM3 5l9 8 9-8",
  globe:
    "M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20m10 10a10 10 0 1 1-20 0 10 10 0 1 1 20 0",
  external: "M6 18 18 6M6 6h12v12",
  reset: "M3 4v6h6M3 10a9 9 0 1 1 1 7",
  calendar: "M3 5h18v16H3zM3 10h18M7 3v4m10-4v4",
  spark: "M12 2v20M2 12h20M5 5l14 14M5 19 19 5",
  layers: "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
};
export function I({
  name,
  size = 17,
}: {
  name: keyof typeof paths;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill={name === "play" ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
export function Mark() {
  return (
    <svg
      width="24"
      height="34"
      viewBox="0 0 24 34"
      aria-hidden="true"
      fill="none"
      stroke="#fa532a"
      strokeLinecap="round"
      strokeWidth="3.3"
    >
      <path d="M10 2Q33 17 10 32M7 7Q23 17 7 27M4 12Q13 17 4 22" />
      <circle cx="2" cy="17" r="1.6" fill="#fa532a" stroke="none" />
    </svg>
  );
}
const logos: Record<Firm, [string, string, string]> = {
  atlas: [
    "#e7edff",
    "#2e50ad",
    "M12 2 23 21H17L12 12 7 21H1ZM12 15 15.5 21H8.5Z",
  ],
  luma: [
    "#e0f0e7",
    "#14745a",
    "M2 2h9v9a9 9 0 0 1-9-9m20 0h-9v9a9 9 0 0 0 9-9M2 22h9v-9a9 9 0 0 0-9 9m20 0h-9v-9a9 9 0 0 1 9 9",
  ],
  forma: ["#f4e7f5", "#823a92", "M3 3h19l-4 5H9v2h8l-4 5H9v7H3Z"],
  norr: ["#f9eed2", "#945c08", "M2 21V3l7 6v12Zm9 0V3l6 6v12Zm8 0V3h3v18Z"],
  dune: [
    "#fbe4db",
    "#b34628",
    "M3 2h3a10 10 0 0 1 0 20H3Zm8 0a10 10 0 1 1 0 20 12 12 0 0 0 0-20",
  ],
  elva: [
    "#e5eff0",
    "#336f77",
    "M2 12 12 2 22 12 12 22ZM12 7 7 12 12 17 17 12Z",
  ],
  pine: ["#ddefd8", "#456a35", "M12 1 22 14h-5l6 7H1l6-7H2Z"],
  rivo: ["#e8e5ff", "#6042aa", "M3 4h12a6 6 0 0 1 2 11l5 6h-8L9 14v7H3Z"],
  sola: [
    "#f9ebc8",
    "#9d6118",
    "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m0 6a4 4 0 1 1 0 8 4 4 0 0 1 0-8",
  ],
  komo: ["#f2e2df", "#943629", "M3 3h6v18H3ZM11 12l9-10v20Z"],
};
export function Logo({ firm }: { firm: Firm }) {
  const [bg, fg, d] = logos[firm];
  return (
    <span
      aria-hidden
      className="logo grid place-items-center shrink-0"
      style={{ backgroundColor: bg }}
    >
      <svg width="22" height="22" viewBox="0 0 24 24">
        <path d={d} fillRule="evenodd" fill={fg} />
      </svg>
    </span>
  );
}
export function Poster() {
  return (
    <svg
      viewBox="0 0 520 268"
      className="poster"
      role="presentation"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="bg" x2="1" y2="1">
          <stop stopColor="#252b29" />
          <stop offset="1" stopColor="#0f1211" />
        </linearGradient>
        <linearGradient id="flap" x2=".65" y2="1">
          <stop stopColor="#ff8043" />
          <stop offset=".55" stopColor="#ff5523" />
          <stop offset="1" stopColor="#e82c07" />
        </linearGradient>
        <linearGradient id="paper" x2=".36" y2=".96">
          <stop stopColor="#fffef3" />
          <stop offset="1" stopColor="#bcbcb3" />
        </linearGradient>
        <pattern id="grid" width="13" height="13" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".85" fill="#faf7ef" opacity=".16" />
        </pattern>
        <pattern
          id="stripes"
          width="3"
          height="3"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(40)"
        >
          <path d="M0 0v3" stroke="black" opacity=".27" strokeWidth="1" />
        </pattern>
        <filter id="shade" x="-40%" y="-50%" width="200%" height="225%">
          <feDropShadow
            dx="1"
            dy="12"
            stdDeviation="10"
            floodColor="#090b0a"
            floodOpacity=".74"
          />
        </filter>
      </defs>
      <rect width="520" height="268" fill="url(#bg)" />
      <rect width="520" height="268" fill="url(#grid)" />
      <g
        fill="none"
        stroke="#e4eadb"
        strokeWidth=".85"
        transform="rotate(-21 330 127)"
      >
        {Array.from({ length: 8 }, (_, i) => (
          <ellipse
            key={i}
            cx="330"
            cy="127"
            rx={160 + i * 22}
            ry={71 + i * 10}
            opacity={0.32 - i * 0.032}
            strokeDasharray={i === 3 ? "5 6" : undefined}
          />
        ))}
      </g>
      <path
        d="M31 50V36h14m430 0h14v14M31 218v14h14m430 0h14v-14"
        stroke="#fcfaef"
        strokeWidth="1.5"
        opacity=".38"
        fill="none"
      />
      <g fill="#ff6636">
        {[
          [159, 62],
          [459, 170],
          [221, 236],
          [406, 32],
        ].map(([x, y], i) => (
          <path key={i} d={`M${x} ${y - 7} l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z`} />
        ))}
      </g>
      <g className="floatMail">
        <g
          transform="translate(330 135) rotate(-13) scale(.93)"
          filter="url(#shade)"
        >
          <path
            fill="#da340b"
            stroke="#ff7041"
            strokeWidth="1.6"
            d="M-106-38 -6-113 Q0-117 6-113 L106-38V84H-106Z"
          />
          <g transform="rotate(16 20 -45)">
            <rect
              x="-81"
              y="-89"
              rx="6"
              width="177"
              height="115"
              fill="#bbbeb7"
            />
            <path d="M-78-88H92" stroke="white" />
          </g>
          <g transform="rotate(-6)">
            <rect
              x="-89"
              y="-88"
              rx="6"
              width="178"
              height="137"
              fill="url(#paper)"
              stroke="#fffdf0"
            />
            <g transform="translate(-65 -65)">
              <circle cx="0" cy="0" r="6" fill="#f85423" />
              <path d="M13 0H56" stroke="#2e322e" strokeWidth="5" />
              <path
                d="M-5 21H128M-5 31H108M-5 41H90"
                stroke="#8d9089"
                strokeWidth="4"
              />
            </g>
          </g>
          <path
            d="M-106-39L-1 33 106-39V87H-106Z"
            fill="url(#flap)"
            stroke="#ff9963"
            strokeWidth="1.2"
          />
          <path d="M-106 87L-17 22 0 33 17 22 106 87Z" fill="url(#stripes)" />
          <path
            d="M-106 87L-7 22Q0 18 7 22L106 87Z"
            fill="url(#flap)"
            stroke="#ff976b"
            strokeWidth="1.3"
          />
          <path d="M-105 87H105" stroke="#d02700" strokeWidth="2" />
          <g transform="translate(91 -55) rotate(13)">
            <circle cy="4" r="29" fill="#252724" opacity=".42" />
            <circle r="29" fill="#fcfff1" />
            <circle r="25" fill="#107354" />
            <path
              d="M-11 0l7 7L11-8"
              fill="none"
              stroke="white"
              strokeWidth="5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}
