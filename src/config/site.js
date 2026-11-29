import { FacebookIcon, GithubIcon, InstagramIcon, KhamsatIcon, LinkedinIcon, WhatsAppIcon, XIcon, } from "@/components/BrandIcons";
/**
 * ⚠️ عدّل الروابط هنا فقط — تظهر تلقائيًا في الفوتر.
 * رقم واتساب: أرقام فقط مع رمز الدولة وبدون + أو أصفار (مثال: 9665XXXXXXXX).
 */
export const SITE = {
    name: "Orbit",
    email: "hello@orbit.tech",
    whatsappNumber: "249112304780",
    facebook: "https://facebook.com/profile.php?id=61596786068881",
    khamsat: "https://khamsat.com/user/CHANGE_ME",
    linkedin: "#",
    x: "#",
    github: "#",
    instagram: "#",
};
export const WHATSAPP_URL = `https://wa.me/${SITE.whatsappNumber}`;
export const SOCIALS = [
    { id: "whatsapp", label: "WhatsApp", href: WHATSAPP_URL, Icon: WhatsAppIcon },
    { id: "facebook", label: "Facebook", href: SITE.facebook, Icon: FacebookIcon },
    { id: "khamsat", label: "Khamsat — خمسات", href: SITE.khamsat, Icon: KhamsatIcon },
    { id: "linkedin", label: "LinkedIn", href: SITE.linkedin, Icon: LinkedinIcon },
    // { id: "x", label: "X", href: SITE.x, Icon: XIcon },
    // { id: "github", label: "GitHub", href: SITE.github, Icon: GithubIcon },
    { id: "instagram", label: "Instagram", href: SITE.instagram, Icon: InstagramIcon },
];
