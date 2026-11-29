import { cn } from "@/lib/utils";
import { link } from "@/lib/paths";

export default function Logo({ className, onClick }) {
    return (<a href={link("/#home")} aria-label="Orbit" onClick={onClick} className="flex items-center gap-3 font-semibold tracking-[.01em]">
      <svg viewBox="0 0 968 355" aria-hidden="true" className={cn("block h-[30px] w-auto mob:h-[26px]", className)}>
        <use href="#orbit-logo"/>
      </svg>
    </a>);
}
