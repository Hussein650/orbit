import { useLang } from "@/i18n/LanguageProvider";
import Reveal from "@/components/Reveal";
const icons = [
    <path d="M14 12 5 20l9 8M26 12l9 8-9 8M23 8l-6 24"/>,
    <>
    <circle cx="20" cy="20" r="6"/>
    <path d="M20 4v8M20 28v8M4 20h8M28 20h8M9 9l6 6M25 25l6 6M31 9l-6 6M15 25l-6 6"/>
  </>,
    <>
    <rect x="5" y="7" width="30" height="22" rx="3"/>
    <path d="M14 35h12M20 29v6M5 14h30"/>
  </>,
    <>
    <path d="M5 32 15 20l7 6 13-16"/>
    <path d="M27 10h8v8"/>
  </>,
];
function track(e) {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
}
export default function Services() {
    const { t } = useLang();
    return (<section id="services" className="pb-[clamp(80px,13vw,170px)]">
      <div className="wrap">
        <Reveal as="h2">{t.services.title}</Reveal>
        <div className="mt-[60px] grid grid-cols-4 gap-[18px] tab:grid-cols-2 xs:grid-cols-1">
          {t.services.items.map((s, i) => (<Reveal as="article" key={i} onPointerMove={track} className="glow-card relative flex min-h-[340px] flex-col overflow-hidden rounded-[22px] border border-line bg-gradient-to-b from-[#14171d] to-ch px-7 pb-9 pt-[34px] transition-[border-color,transform,box-shadow] duration-[400ms] hover:-translate-y-1.5 hover:border-tq/55 hover:shadow-[0_20px_60px_-20px_var(--glow)] xs:min-h-[280px]">
              <div className="num">{String(i + 1).padStart(2, "0")}</div>
              <svg viewBox="0 0 40 40" aria-hidden="true" className="mb-[22px] mt-auto h-10 w-10 fill-none stroke-tq stroke-[1.4]">
                {icons[i]}
              </svg>
              <h3 className="mb-2.5 mt-0 text-[1.25rem] font-semibold">{s.title}</h3>
              <p className="lh-ar m-0 text-[.95rem] text-mut">{s.text}</p>
            </Reveal>))}
        </div>
      </div>
    </section>);
}
