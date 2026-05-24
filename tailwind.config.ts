import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0c",
        panel: "rgba(255,255,255,0.04)",
        cyan: "#00ffcc",
        purple: "#7000ff"
      },
      boxShadow: {
        glow: "0 0 40px rgba(0,255,204,0.15)",
        purple: "0 0 40px rgba(112,0,255,0.2)"
      },
      backdropBlur: {
        xs: "4px"
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseGlow: "pulseGlow 4s infinite"
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        },
        pulseGlow: {
          "0%,100%": {
            opacity: "0.6"
          },
          "50%": {
            opacity: "1"
          }
        }
      }
    }
  },
  plugins: []
};

export default config;