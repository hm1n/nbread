import type { Config } from "tailwindcss";

// 디자인 시스템 v0.2의 시맨틱 토큰을 Tailwind 이름으로 연결해요.
// 색 값은 globals.css의 CSS 변수에 있고, 여기서는 이름만 정해요.
const color = (name: string) => `var(--${name})`;

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        fg: {
          neutral: color("fg-neutral"),
          muted: color("fg-neutral-muted"),
          subtle: color("fg-neutral-subtle"),
          placeholder: color("fg-placeholder"),
          disabled: color("fg-disabled"),
          positive: color("fg-positive"),
          warning: color("fg-warning"),
          critical: color("fg-critical"),
          informative: color("fg-informative"),
          "on-solid": color("fg-on-solid"),
        },
        bg: {
          "layer-basement": color("bg-layer-basement"),
          "layer-default": color("bg-layer-default"),
          "layer-floating": color("bg-layer-floating"),
          overlay: color("bg-overlay"),
          "brand-solid": color("bg-brand-solid"),
          "brand-solid-pressed": color("bg-brand-solid-pressed"),
          "neutral-solid": color("bg-neutral-solid"),
          "neutral-solid-pressed": color("bg-neutral-solid-pressed"),
          "neutral-weak": color("bg-neutral-weak"),
          "neutral-weak-pressed": color("bg-neutral-weak-pressed"),
          "transparent-pressed": color("bg-transparent-pressed"),
          "critical-solid": color("bg-critical-solid"),
          "critical-solid-pressed": color("bg-critical-solid-pressed"),
          "positive-weak": color("bg-positive-weak"),
          "warning-weak": color("bg-warning-weak"),
          "informative-weak": color("bg-informative-weak"),
          "critical-weak": color("bg-critical-weak"),
          highlight: color("bg-highlight"),
          disabled: color("bg-disabled"),
          inverse: color("bg-inverse"),
        },
        stroke: {
          "neutral-weak": color("stroke-neutral-weak"),
          "neutral-muted": color("stroke-neutral-muted"),
          "focus-ring": color("stroke-focus-ring"),
        },
      },
      fontSize: {
        "amount-hero": [
          "2rem",
          { lineHeight: "2.625rem", letterSpacing: "-0.03em", fontWeight: "700" },
        ],
        "screen-title": [
          "1.5rem",
          { lineHeight: "2.0625rem", letterSpacing: "-0.025em", fontWeight: "700" },
        ],
        "sheet-title": [
          "1.375rem",
          { lineHeight: "1.875rem", letterSpacing: "-0.02em", fontWeight: "700" },
        ],
        "card-title": [
          "1.25rem",
          { lineHeight: "1.75rem", letterSpacing: "-0.02em", fontWeight: "700" },
        ],
        "dialog-title": [
          "1.25rem",
          { lineHeight: "1.75rem", letterSpacing: "-0.02em", fontWeight: "700" },
        ],
        "section-title": [
          "1.125rem",
          { lineHeight: "1.5rem", letterSpacing: "-0.015em", fontWeight: "700" },
        ],
        "row-title": [
          "1rem",
          { lineHeight: "1.375rem", letterSpacing: "-0.01em", fontWeight: "600" },
        ],
        body: ["1rem", { lineHeight: "1.5rem", fontWeight: "400" }],
        "body-small": ["0.9375rem", { lineHeight: "1.375rem", fontWeight: "400" }],
        "row-detail": ["0.8125rem", { lineHeight: "1.125rem", fontWeight: "400" }],
        caption: ["0.75rem", { lineHeight: "1rem", fontWeight: "400" }],
        "button-cta": ["1.0625rem", { lineHeight: "1.5rem", fontWeight: "700" }],
        button: ["1rem", { lineHeight: "1.375rem", fontWeight: "600" }],
      },
      spacing: {
        "between-text": "4px",
        "title-desc": "8px",
        "nav-to-title": "8px",
        "section-head": "8px",
        "row-y": "14px",
        component: "16px",
        inset: "16px",
        "card-padding": "20px",
        gutter: "24px",
        "card-block": "24px",
        "title-bottom": "32px",
        section: "40px",
        "screen-bottom": "40px",
      },
      borderRadius: {
        sm: "8px",
        md: "14px",
        lg: "16px",
        xl: "20px",
        "2xl": "24px",
        sheet: "28px",
      },
      boxShadow: {
        s2: "var(--shadow-s2)",
        s3: "var(--shadow-s3)",
      },
      maxWidth: {
        screen: "480px",
      },
      // 모션 값은 globals.css의 CSS 변수에 있어요. 스크립트 모션도 같은 변수를 읽어요.
      transitionDuration: {
        fast: "var(--duration-fast)",
        base: "var(--duration-base)",
        slow: "var(--duration-slow)",
      },
      transitionTimingFunction: {
        standard: "var(--ease-standard)",
        enter: "var(--ease-enter)",
        exit: "var(--ease-exit)",
      },
    },
  },
  plugins: [],
};

export default config;
