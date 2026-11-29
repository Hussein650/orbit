import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
/** حلقة الشعار الحيّة في الهيرو — نفس الرسم الأصلي بالكامل */
export default function OrbCanvas({ className }) {
    const ref = useRef(null);
    useEffect(() => {
        const cv = ref.current;
        if (!cv)
            return;
        const ctx = cv.getContext("2d");
        if (!ctx)
            return;
        const TAU = Math.PI * 2, MINT = "0,229,204";
        const rm = matchMedia("(prefers-reduced-motion:reduce)").matches;
        let S = 0, run = true, mx = 0, my = 0, sx = 0, sy = 0, raf = 0;
        const T0 = performance.now();
        const dust = Array.from({ length: 48 }, () => ({
            a: Math.random() * TAU, r: 0.7 + Math.random() * 0.8, z: Math.random(),
            s: (0.012 + Math.random() * 0.03) * (Math.random() < 0.5 ? -1 : 1),
        }));
        const ease = (x) => { x = Math.min(1, Math.max(0, x)); return 1 - Math.pow(1 - x, 3); };
        const glow = (x, y, r, a) => {
            const g = ctx.createRadialGradient(x, y, 0, x, y, r);
            g.addColorStop(0, `rgba(${MINT},${a})`);
            g.addColorStop(1, `rgba(${MINT},0)`);
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(x, y, r, 0, TAU);
            ctx.fill();
        };
        const draw = (t) => {
            const k = ease(t / 1.6), kd = ease((t - 0.5) / 1.1);
            sx += (mx - sx) * 0.06;
            sy += (my - sy) * 0.06;
            const c = S / 2, R = S * 0.34, rc = R * 0.78, lw = R * 0.22, half = 0.46, ang = -0.85 + t * 0.36;
            ctx.clearRect(0, 0, S, S);
            ctx.globalCompositeOperation = "lighter";
            glow(c, c, S * 0.5, 0.17 * k);
            ctx.strokeStyle = `rgba(255,255,255,${0.08 * k})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(c, c, R * 1.4, 0, TAU);
            ctx.stroke();
            const sa = -ang * 0.6 + 1, sxp = c + Math.cos(sa) * R * 1.4, syp = c + Math.sin(sa) * R * 1.4;
            glow(sxp, syp, 10, 0.5 * k);
            ctx.fillStyle = `rgba(255,255,255,${0.85 * k})`;
            ctx.beginPath();
            ctx.arc(sxp, syp, 2.2, 0, TAU);
            ctx.fill();
            dust.forEach((p) => {
                p.a += p.s * 0.016;
                const r = p.r * R * 1.1;
                ctx.fillStyle = `rgba(200,255,248,${(0.1 + p.z * 0.4) * k})`;
                ctx.beginPath();
                ctx.arc(c + Math.cos(p.a) * r + sx * 8 * p.z, c + Math.sin(p.a) * r * 0.92 + sy * 6 * p.z, 0.5 + p.z * 1.1, 0, TAU);
                ctx.fill();
            });
            const pu = (t % 4.2) / 4.2;
            ctx.strokeStyle = `rgba(${MINT},${0.22 * (1 - pu) * k})`;
            ctx.beginPath();
            ctx.arc(c, c, R * 0.3 + pu * R * 1.1, 0, TAU);
            ctx.stroke();
            ctx.globalCompositeOperation = "source-over";
            const a0 = ang + half, span = TAU - 2 * half;
            ctx.lineWidth = lw;
            ctx.lineCap = "butt";
            const f = span / TAU;
            let st = "#fff";
            if (ctx.createConicGradient) {
                const g = ctx.createConicGradient(a0, c, c);
                g.addColorStop(0, "rgba(255,255,255,.3)");
                g.addColorStop(f * 0.07, "#fff");
                g.addColorStop(f * 0.9, "#fff");
                g.addColorStop(f, "rgba(200,255,248,.55)");
                st = g;
            }
            ctx.strokeStyle = st;
            ctx.beginPath();
            ctx.arc(c, c, rc, a0, a0 + span * k);
            ctx.stroke();
            if (kd > 0) {
                for (let j = 0; j < 18; j++) {
                    const u = j / 18, a1 = ang - half * (1 - u) * 0.95, a2 = ang - half * (1 - (j + 1) / 18) * 0.95;
                    ctx.strokeStyle = `rgba(${MINT},${0.5 * u * u * kd})`;
                    ctx.lineWidth = lw * 0.3 * u + 1;
                    ctx.beginPath();
                    ctx.arc(c, c, rc, a1, a2);
                    ctx.stroke();
                }
            }
            const cx = c + sx * R * 0.07, cy = c + sy * R * 0.07;
            const cr = R * 0.29 * (1 + 0.025 * Math.sin(t * 1.6)) * ease(t / 1.2);
            ctx.globalCompositeOperation = "lighter";
            glow(cx, cy, cr * 2.6, 0.22 * k);
            ctx.globalCompositeOperation = "source-over";
            ctx.fillStyle = "#fff";
            ctx.beginPath();
            ctx.arc(cx, cy, cr, 0, TAU);
            ctx.fill();
            if (kd > 0) {
                const mxp = c + Math.cos(ang) * rc, myp = c + Math.sin(ang) * rc, mr = R * 0.27 * kd;
                ctx.globalCompositeOperation = "lighter";
                glow(mxp, myp, mr * 3.2, 0.5 * kd);
                ctx.globalCompositeOperation = "source-over";
                const g = ctx.createRadialGradient(mxp - mr * 0.3, myp - mr * 0.35, mr * 0.1, mxp, myp, mr);
                g.addColorStop(0, "#9dfff2");
                g.addColorStop(0.55, "#19e4c7");
                g.addColorStop(1, "#00c9b0");
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(mxp, myp, mr, 0, TAU);
                ctx.fill();
            }
        };
        const resize = () => {
            const d = Math.min(devicePixelRatio || 1, 2);
            S = cv.clientWidth;
            cv.width = cv.height = S * d;
            ctx.setTransform(d, 0, 0, d, 0, 0);
            if (rm)
                draw(6);
        };
        const onMove = (e) => {
            mx = (e.clientX / innerWidth - 0.5) * 2;
            my = (e.clientY / innerHeight - 0.5) * 2;
        };
        const loop = (n) => {
            if (run && !rm)
                draw((n - T0) / 1000);
            raf = requestAnimationFrame(loop);
        };
        addEventListener("pointermove", onMove, { passive: true });
        addEventListener("resize", resize);
        resize();
        const io = new IntersectionObserver((e) => { run = e[0].isIntersecting; });
        io.observe(cv);
        if (!rm)
            raf = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(raf);
            io.disconnect();
            removeEventListener("pointermove", onMove);
            removeEventListener("resize", resize);
        };
    }, []);
    return <canvas ref={ref} aria-hidden="true" className={cn(className)}/>;
}
