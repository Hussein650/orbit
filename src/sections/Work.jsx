import { useLang } from "@/i18n/LanguageProvider";
import Reveal from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { visuals } from "./ProjectVisuals";
import { link } from "@/lib/paths";

export default function Work() {
    const { t } = useLang();
    return (<section id="work" className="pb-[clamp(80px,13vw,170px)]">
      <div className="wrap">
        <Reveal as="h2">
          <span>{t.work.a}</span> <span className="tq">{t.work.b}</span>
        </Reveal>
        <div className="mt-[60px] grid gap-[26px]">
          {t.work.items.map((p, i) => {
            const even = i % 2 === 1;
            return (<Reveal as="article" key={i} className={cn("group grid overflow-hidden rounded-[26px] border border-line bg-ch transition-[border-color] duration-[400ms] hover:border-tq/50 tab:grid-cols-1", even ? "grid-cols-[1fr_1.4fr]" : "grid-cols-[1.4fr_1fr]")}>
                <div className={cn("relative min-h-[360px] overflow-hidden bg-[#07090c]", even && "order-2 tab:order-none")}>
                  {visuals[i]}
                </div>
                <div className="flex flex-col justify-center gap-3.5 p-[clamp(28px,4vw,56px)]">
                  <small className="text-[.85rem] text-tq">{p.cat}</small>
                  <h3 className="m-0 text-[clamp(1.6rem,3vw,2.4rem)] font-bold tracking-[-.02em]">{p.title}</h3>
                  <p className="lh-ar m-0 max-w-[26em] text-mut">{p.text}</p>
                  <a href={link("/#contact")} className="mt-2.5 inline-flex gap-2.5 self-start border-b border-tq pb-1 font-medium transition-[gap,color] duration-300 hover:gap-[18px] hover:text-tq">
                    <span>{t.work.view}</span>
                    <i aria-hidden="true" className="inline-block not-italic rtl:scale-x-[-1]">→</i>
                  </a>
                </div>
              </Reveal>);
        })}
        </div>
      </div>
    </section>);
}
