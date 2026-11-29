import { useLang } from "@/i18n/LanguageProvider";
import { Button } from "@/components/ui/button";
import OrbCanvas from "@/components/OrbCanvas";
import Reveal from "@/components/Reveal";
import { link } from "@/lib/paths";

export default function Hero() {
    const { t } = useLang();
    return (<section className="hero-bg relative flex items-center overflow-hidden">
      <OrbCanvas className="pointer-events-none absolute end-[-4%] top-1/2 aspect-square w-[min(780px,62vw)] -translate-y-1/2 mob:end-[-30%] mob:w-[110vw] mob:opacity-[.32]"/>
      <div className="wrap relative z-[2] pb-[90px] pt-[130px]">
        <h1 className="drop-shadow-[0_2px_4px_rgba(0,0,0,.3)]">
          <span className="line"><span>{t.hero.l1}</span></span>
          <span className="line"><span><span className="tq">{t.hero.l2}</span></span></span>
        </h1>
        <Reveal as="p" className="lh-ar mb-10 mt-0 max-w-[34em] text-[clamp(1rem,1.5vw,1.2rem)] text-mut [text-shadow:0_1px_12px_rgba(0,0,0,.85)]">
          {t.hero.sub}
        </Reveal>
        <Reveal className="flex flex-wrap gap-3.5">
          <Button asChild><a href={link("/#work")}>{t.hero.cta1}</a></Button>
          <Button asChild variant="ghost"><a href={link("/#contact")}>{t.hero.cta2}</a></Button>
        </Reveal>
      </div>
    </section>);
}
