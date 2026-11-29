import { ArrowUp, Mail } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { SITE, SOCIALS, WHATSAPP_URL } from "@/config/site";
import { WhatsAppIcon, KhamsatIcon } from "@/components/BrandIcons";
import { Button } from "@/components/ui/button";
import Logo from "@/components/Logo";
import { link } from "@/lib/paths";

const chip = "grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-white/[.03] text-tq transition-all duration-300 group-hover:border-tq/60 group-hover:bg-tq/10";
export default function Footer() {
    const { t } = useLang();
    const f = t.footer;
    const nav = [
        { href: link("/#home"), label: t.nav.home },
        { href: link("/#services"), label: t.nav.services },
        { href: link("/#work"), label: t.nav.work },
        { href: link("/#about"), label: t.nav.about },
    ];
    const contacts = [
        { href: `mailto:${SITE.email}`, label: SITE.email, ltr: true, icon: <Mail size={16}/>, external: false },
        { href: WHATSAPP_URL, label: f.whatsapp, ltr: false, icon: <WhatsAppIcon width={16} height={16}/>, external: true },
        { href: SITE.khamsat, label: f.khamsat, ltr: false, icon: <KhamsatIcon width={16} height={16}/>, external: true },
    ];
    return (<footer className="relative overflow-hidden border-t border-line bg-black pb-9 pt-[70px] text-[.92rem] text-mut">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-tq/70 to-transparent"/>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[260px] bg-[radial-gradient(600px_220px_at_50%_0%,rgba(0,229,204,.10),transparent_70%)]"/>

      <div className="wrap relative">
        <div className="grid grid-cols-[1.6fr_1fr_1.2fr] gap-10 tab:grid-cols-2 xs:grid-cols-1">
          {/* العلامة + التواصل الاجتماعي */}
          <div className="tab:col-span-2 xs:col-span-1">
            <Logo className="h-[34px]"/>
            <p className="mb-0 mt-4 max-w-[22em]">{f.about}</p>
            <h4 className="mb-3.5 mt-7 text-[.95rem] font-semibold text-white">{f.follow}</h4>
            <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
              {SOCIALS.map(({ id, label, href, Icon }) => (<li key={id}>
                  <Button asChild variant="social" size="icon" className="h-[42px] w-[42px]">
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                      <Icon />
                    </a>
                  </Button>
                </li>))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-[.95rem] font-semibold text-white">{f.navigate}</h4>
            <ul className="m-0 grid list-none gap-2.5 p-0">
              {nav.map((l) => (<li key={l.href}><a href={l.href} className="transition-colors hover:text-tq">{l.label}</a></li>))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-[.95rem] font-semibold text-white">{f.contact}</h4>
            <ul className="m-0 grid list-none gap-3.5 p-0">
              {contacts.map((c) => (<li key={c.href}>
                  <a href={c.href} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-center gap-3 transition-colors hover:text-white">
                    <span className={chip}>{c.icon}</span>
                    <span>{c.label}</span>
                  </a>
                </li>))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-[.85rem]">
          <p className="m-0"><span>© 2026 Orbit.</span> <span>{f.rights}</span></p>
          <Button variant="social" size="icon" className="h-10 w-10" aria-label={f.top} title={f.top} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <ArrowUp size={18}/>
          </Button>
        </div>
      </div>
    </footer>);
}
