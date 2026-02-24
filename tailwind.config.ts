import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ["var(--font-outfit)", "sans-serif"],
                mono: ["var(--font-fira)", "monospace"],
            },
            colors: {
                brand: {
                    50: "#f0f4ff",
                    100: "#e0e9ff",
                    200: "#c7d7fe",
                    300: "#a5bdfc",
                    400: "#8199f8",
                    500: "#6370f1",
                    600: "#5253e5",
                    700: "#4341ca",
                    800: "#3837a3",
                    900: "#323281",
                    950: "#1e1d4c",
                },
                accent: {
                    400: "#34d399",
                    500: "#10b981",
                    600: "#059669",
                },
            },
            backgroundImage: {
                "hero-gradient":
                    "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(99,112,241,0.3), transparent)",
                "card-gradient":
                    "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
            },
            animation: {
                "fade-up": "fadeUp 0.7s ease-out forwards",
                "float": "float 6s ease-in-out infinite",
                "pulse-slow": "pulse 4s ease-in-out infinite",
                "spin-slow": "spin 20s linear infinite",
                "typing": "typing 3.5s steps(30, end) forwards, blink 0.8s step-end infinite",
            },
            keyframes: {
                fadeUp: {
                    "0%": { opacity: "0", transform: "translateY(30px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                float: {
                    "0%, 100%": { transform: "translateY(0px)" },
                    "50%": { transform: "translateY(-20px)" },
                },
                typing: {
                    from: { width: "0" },
                    to: { width: "100%" },
                },
                blink: {
                    "0%, 100%": { borderColor: "transparent" },
                    "50%": { borderColor: "white" },
                },
            },
        },
    },
    plugins: [],
};
export default config;
