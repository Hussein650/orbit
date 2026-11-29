export default {
    darkMode: ["class"],
    content: ["./index.html", "./src/**/*.{js,jsx}"],
    theme: {
        extend: {
            // نقاط التوقف نفسها المستخدمة في التصميم الأصلي (max-width)
            screens: {
                tab: { max: "1000px" },
                mob: { max: "820px" },
                xs: { max: "560px" },
            },
            colors: {
                ink: "#050505",
                ch: "#111318",
                tq: "rgb(0 229 204 / <alpha-value>)",
                mut: "#9aa3ad",
                line: "rgba(255,255,255,.1)",
                // shadcn tokens
                background: "var(--bg)",
                foreground: "var(--fg)",
                border: "var(--line)",
                input: "var(--line)",
                ring: "var(--tq)",
                primary: { DEFAULT: "var(--tq)", foreground: "#021311" },
                muted: { DEFAULT: "var(--ch)", foreground: "var(--mut)" },
            },
            borderColor: { DEFAULT: "var(--line)" },
            fontFamily: {
                lat: ["Inter", "Cairo", "sans-serif"],
            },
        },
    },
    plugins: [],
};
