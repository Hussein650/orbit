import { useLang } from "@/i18n/LanguageProvider";
import Reveal from "@/components/Reveal";
export default function Intro() {
    const { t } = useLang();
    return (<section id="about" className="py-[clamp(80px,13vw,170px)]">
      <div className="wrap grid grid-cols-[1.2fr_1fr] items-end gap-[60px] tab:grid-cols-1">
        <Reveal as="h2" className="max-w-[8em]">
          <span>{t.intro.a}</span> <span className="tq">{t.intro.b}</span>
        </Reveal>
        <Reveal as="p" className="lh-ar m-0 ms-auto max-w-[30em] text-[clamp(1.1rem,2vw,1.55rem)] text-mut tab:ms-0">
          {t.intro.p}
        </Reveal>
      </div>
    </section>);
}
