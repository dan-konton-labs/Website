/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B0F17",
        ink2: "#111827",
        gold: {
          DEFAULT: "#BFA46F",
          bright: "#EDD493",
          dim: "#755E35",
        },
        teal: {
          DEFAULT: "#2B687A",
          bright: "#478A9E",
          luminous: "#4FB8B1",
        },
        parchment: "#F3EFE4",
        mist: "#9AA5B1",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-manrope)", "sans-serif"],
      },
      keyframes: {
        "slow-spin": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "slow-spin-reverse": {
          "0%": { transform: "rotate(360deg)" },
          "100%": { transform: "rotate(0deg)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "float-gentle": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-7px)" },
        },
        "beacon-ring": {
          "0%": { transform: "scale(0.85)", opacity: "0.75" },
          "70%, 100%": { transform: "scale(2.3)", opacity: "0" },
        },
      },
      animation: {
        "slow-spin": "slow-spin 70s linear infinite",
        "slow-spin-reverse": "slow-spin-reverse 95s linear infinite",
        "fade-up": "fade-up 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "float-gentle": "float-gentle 7s ease-in-out infinite",
        "beacon-ring": "beacon-ring 2.6s cubic-bezier(0.2, 0.7, 0.2, 1) infinite",
      },
    },
  },
  plugins: [],
};
