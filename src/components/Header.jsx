import { useEffect, useState } from "react";
import { useLang } from "@/i18n/LanguageProvider";
import { Button } from "@/components/ui/button";
import Logo from "@/components/Logo";
import { cn } from "@/lib/utils";
import { link } from "@/lib/paths";

export default function Header() {
    const { t, toggle } = useLang();
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    useEffect(() => {
        const on = () => setScrolled(window.scrollY > 40);
        on();
        window.addEventListener("scroll", on, { passive: true });
        return () => window.removeEventListener("scroll", on);
    }, []);

    const links = [
      { id: "home", label: t.nav.home },
      { id: "services", label: t.nav.services },
      { id: "work", label: t.nav.work },
      { id: "about", label: t.nav.about },
      { id: "contact", label: t.nav.contact },
    ];
    
    return (
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b pt-[env(safe-area-inset-top,0px)] transition-[border-color] duration-[400ms]",
          scrolled ? "border-line" : "border-transparent"
        )}
      >
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 -z-10 bg-[rgba(5,5,5,.72)] backdrop-blur-[14px] transition-opacity duration-[400ms]",
            scrolled ? "opacity-100" : "opacity-0"
          )}
        />
          <div className="wrap">
            <nav aria-label="Primary" className="flex h-[76px] items-center justify-between">
              <Logo />
              <ul id="menu" className={cn("m-0 flex list-none items-center gap-[34px] p-0 text-[.92rem] text-[#cfd6dc]", "mob:fixed mob:inset-0 mob:z-[-1] mob:flex-col mob:justify-center mob:gap-7 mob:bg-[rgba(5,5,5,.96)] mob:text-[1.6rem] mob:backdrop-blur-[16px] mob:transition-transform mob:duration-500 mob:ease-[cubic-bezier(.2,.8,.2,1)]", open ? "mob:translate-y-0" : "mob:-translate-y-full")}>
                {links.map((l) => (
                  <li key={l.id}>
                    <a
                      href={`#${l.id}`}
                      className="hover:text-tq"
                      onClick={(e) => {
                        e.preventDefault();
                        setOpen(false);
                        document.getElementById(l.id)?.scrollIntoView({ behavior: "smooth" });
                      }}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-3.5">
                <button type="button" onClick={toggle} aria-label="Switch language" className="cursor-pointer rounded-full border border-line bg-transparent px-3.5 py-[7px] font-lat text-[.8rem] font-semibold text-[#cfd6dc] transition-colors hover:border-tq hover:text-tq">
                  {t.nav.langBtn}
                </button>
                <Button asChild variant="outline" size="sm" className="mob:hidden">
                  <a href={link("/#contact")}>{t.nav.cta}</a>
                </Button>
                <button className="hidden h-11 w-11 cursor-pointer border-0 bg-transparent text-white mob:block" aria-label={t.nav.menu} aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
                  <span className="mx-auto my-[5px] block h-0.5 w-[22px] bg-white transition-all duration-300"/>
                  <span className="mx-auto my-[5px] block h-0.5 w-[22px] bg-white transition-all duration-300"/>
                </button>
              </div>
            </nav>
          </div>          
      </header>
    );
}
