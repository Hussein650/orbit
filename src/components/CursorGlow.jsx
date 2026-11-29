import { useEffect, useRef } from "react";
export default function CursorGlow() {
    const ref = useRef(null);
    useEffect(() => {
        const el = ref.current;
        if (!el || !matchMedia("(pointer:fine)").matches)
            return;
        const move = (e) => {
            el.style.opacity = "1";
            el.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
        };
        addEventListener("pointermove", move, { passive: true });
        return () => removeEventListener("pointermove", move);
    }, []);
    return (<div ref={ref} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[1] -ml-[170px] -mt-[170px] h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(0,229,204,.12),transparent_65%)] opacity-0 transition-opacity duration-[400ms] will-change-transform"/>);
}
