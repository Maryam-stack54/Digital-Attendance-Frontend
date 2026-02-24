/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",              // blue-600
        "primary-foreground": "#ffffff",

        secondary: "#64748b",            // slate-500
        foreground: "#0f172a",            // slate-900
        muted: "#94a3b8",                 // slate-400
        "muted-foreground": "#64748b",

        card: "#ffffff",
        border: "#e5e7eb",

        success: "#16a34a",               // green-600
        destructive: "#dc2626",           // red-600
      },
    },
  },
  plugins: [],
};
