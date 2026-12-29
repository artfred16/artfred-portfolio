import type { Config } from "tailwindcss";

// The theme colors are full CSS colors in variables (e.g. hsl(199, 89%, 60%)), which Tailwind can't make
// transparent on its own. Mixing with transparent lets classes like bg-ocean-primary/15 work.
const withAlpha = (variable: string) =>
  `color-mix(in srgb, var(${variable}) calc(<alpha-value> * 100%), transparent)`;

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        chart: {
          "1": "var(--chart-1)",
          "2": "var(--chart-2)",
          "3": "var(--chart-3)",
          "4": "var(--chart-4)",
          "5": "var(--chart-5)",
        },
        ocean: {
          dark: withAlpha("--ocean-dark"),
          surface: withAlpha("--ocean-surface"),
          "surface-variant": withAlpha("--ocean-surface-variant"),
          outline: withAlpha("--ocean-outline"),
          primary: withAlpha("--ocean-primary"),
          secondary: withAlpha("--ocean-secondary"),
          tertiary: withAlpha("--ocean-tertiary"),
          accent: withAlpha("--ocean-accent"),
          warning: withAlpha("--ocean-warning"),
          error: withAlpha("--ocean-error"),
          success: withAlpha("--ocean-success"),
          info: withAlpha("--ocean-info"),
        },
        sidebar: {
          DEFAULT: "var(--sidebar-background)",
          foreground: "var(--sidebar-foreground)",
          primary: "var(--sidebar-primary)",
          "primary-foreground": "var(--sidebar-primary-foreground)",
          accent: "var(--sidebar-accent)",
          "accent-foreground": "var(--sidebar-accent-foreground)",
          border: "var(--sidebar-border)",
          ring: "var(--sidebar-ring)",
        },
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        // Hero wall of project covers: each list is shown twice, so moving by half loops seamlessly.
        "wall-up": {from: {transform: "translateY(0)"}, to: {transform: "translateY(-50%)"}},
        "wall-down": {from: {transform: "translateY(-50%)"}, to: {transform: "translateY(0)"}},
        cursor: { "0%, 55%": { opacity: "1" }, "60%, 95%": { opacity: "0" }, "100%": { opacity: "1" } },
        "marquee": {from: {transform: "translateX(0)"}, to: {transform: "translateX(-50%)"}},
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "wall-up": "wall-up 70s linear infinite",
        "wall-down": "wall-down 80s linear infinite",
        cursor: "cursor 1.2s steps(1) infinite",
        "marquee": "marquee 60s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;
