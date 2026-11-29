import { useLang } from "@/i18n/LanguageProvider";
import { SITE } from "@/config/site";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";
export default function FinalCta() {
    const { t } = useLang();
    return (<section id="contact" className="final-bg relative overflow-hidden border-t border-line py-[clamp(80px,13vw,170px)] text-center">
      <div className="wrap">
        <Reveal as="h2" className="mx-auto text-[clamp(2.6rem,7.5vw,6rem)]">
          <span>{t.final.a}</span>
          <br />
          <span>{t.final.b}</span> <span className="tq">{t.final.c}</span>
        </Reveal>
        <Reveal as="p" className="mx-auto mb-[38px] mt-0 max-w-[26em] text-[1.2rem] text-mut">
          {t.final.p}
        </Reveal>
        <Reveal>
          <Button asChild>
            <a href={`mailto:${SITE.email}`}>{t.final.btn}</a>
          </Button>
        </Reveal>
      </div>
    </section>);
}
