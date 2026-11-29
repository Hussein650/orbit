import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { translations } from "./translations";
const LanguageContext = createContext(null);
const STORAGE_KEY = "orbit-lang";
function getInitialLang() {
    try {
        return localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "ar";
    }
    catch {
        return "ar";
    }
}
export function LanguageProvider({ children }) {
    const [lang, setLang] = useState(getInitialLang);
    useEffect(() => {
        const root = document.documentElement;
        root.lang = lang;
        root.dir = lang === "ar" ? "rtl" : "ltr";
        document.title = translations[lang].meta.title;
        document
            .querySelector("meta[name=description]")
            ?.setAttribute("content", translations[lang].meta.description);
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        }
        catch {
            /* ignore */
        }
    }, [lang]);
    const toggle = useCallback(() => setLang((l) => (l === "ar" ? "en" : "ar")), []);
    const value = useMemo(() => ({ lang, t: translations[lang], toggle }), [lang, toggle]);
    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
    const ctx = useContext(LanguageContext);
    if (!ctx)
        throw new Error("useLang must be used inside <LanguageProvider>");
    return ctx;
}
