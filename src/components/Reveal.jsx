import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
/** يظهر العنصر بحركة fade عند دخوله الشاشة (نفس .fade الأصلية) */
export default function Reveal({ as: Tag = "div", className, children, ...rest }) {
    const ref = useRef(null);
    const [shown, setShown] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el)
            return;
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) {
                setShown(true);
                io.disconnect();
            }
        }, { threshold: 0.15 });
        io.observe(el);
        return () => io.disconnect();
    }, []);
    return (<Tag ref={ref} className={cn("fade", shown && "in", className)} {...rest}>
      {children}
    </Tag>);
}
