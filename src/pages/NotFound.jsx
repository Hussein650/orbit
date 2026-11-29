import { Link } from "react-router-dom";
import { useLang } from "@/i18n/LanguageProvider";
import { Button } from "@/components/ui/button";
export default function NotFound() {
    const { t } = useLang();
    return (<main className="hero-bg grid place-items-center px-6 text-center">
      <div>
        <h1 className="mx-auto"><span className="tq">404</span></h1>
        <h2 className="!text-[clamp(1.6rem,3vw,2.4rem)]">{t.notFound.title}</h2>
        <p className="mx-auto mb-9 mt-0 max-w-[26em] text-mut">{t.notFound.text}</p>
        <Button asChild><Link to="/">{t.notFound.back}</Link></Button>
      </div>
    </main>);
}
