const svgProps = { viewBox: "0 0 600 400", preserveAspectRatio: "xMidYMid slice", "aria-hidden": true };
const cls = "absolute inset-0 h-full w-full transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.06]";
const Grad = ({ id, cx, cy, o }) => (<defs>
    <radialGradient id={id} cx={cx} cy={cy}>
      <stop offset="0" stopColor="#00E5CC" stopOpacity={o}/>
      <stop offset="1" stopColor="#00E5CC" stopOpacity="0"/>
    </radialGradient>
  </defs>);
export const visuals = [
    <svg key="a" {...svgProps} className={cls}>
    <Grad id="grad-a" cx=".7" cy=".3" o=".35"/>
    <rect width="600" height="400" fill="url(#grad-a)"/>
    <g fill="none" stroke="#fff" strokeOpacity=".18">
      <ellipse cx="300" cy="200" rx="220" ry="70" transform="rotate(-18 300 200)"/>
      <ellipse cx="300" cy="200" rx="150" ry="150"/>
    </g>
    <circle cx="300" cy="200" r="34" fill="#111318" stroke="#00E5CC"/>
    <circle cx="470" cy="118" r="9" fill="#00E5CC"/>
  </svg>,
    <svg key="b" {...svgProps} className={cls}>
    <Grad id="grad-b" cx=".3" cy=".7" o=".3"/>
    <rect width="600" height="400" fill="url(#grad-b)"/>
    <g stroke="#00E5CC" strokeOpacity=".5" fill="none">
      <path d="M60 300 150 220 240 260 330 150 420 190 540 80"/>
    </g>
    <g fill="#fff" fillOpacity=".85">
      <circle cx="150" cy="220" r="5"/><circle cx="240" cy="260" r="5"/>
      <circle cx="330" cy="150" r="5"/><circle cx="420" cy="190" r="5"/>
    </g>
    <circle cx="540" cy="80" r="9" fill="#00E5CC"/>
  </svg>,
    <svg key="c" {...svgProps} className={cls}>
    <Grad id="grad-c" cx=".5" cy=".2" o=".3"/>
    <rect width="600" height="400" fill="url(#grad-c)"/>
    <g fill="none" stroke="#fff" strokeOpacity=".2">
      <rect x="110" y="70" width="380" height="250" rx="14"/>
      <path d="M110 110h380"/>
    </g>
    <rect x="140" y="140" width="150" height="14" rx="7" fill="#fff" fillOpacity=".7"/>
    <rect x="140" y="170" width="220" height="10" rx="5" fill="#fff" fillOpacity=".25"/>
    <rect x="140" y="250" width="110" height="34" rx="17" fill="#00E5CC"/>
  </svg>,
];
