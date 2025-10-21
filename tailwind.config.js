/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@heroui/react/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FFD700",         // Ouro - Liberdade econômica e valor individual
        secondary: "#0A0A0A",       // Preto profundo - autoridade e solidez
        background: "#0D0D0D",      // Fundo global escuro
        neutralDark: "#1C1C1C",     // Fundo alternado
        neutralMedium: "#2E2E2E",   // Containers e painéis
        accent: "#3A86FF",          // Azul Liberdade - tecnologia e confiança
        success: "#00C853",         // Verde - reputação positiva
        error: "#FF1744",           // Vermelho - alerta ou baixa confiança
        textPrimary: "#F5F5F5",     // Texto principal
        textSecondary: "#BDBDBD",   // Texto secundário
      },
      boxShadow: {
        gold: "0 0 25px rgba(255, 215, 0, 0.1)", // sombra dourada sutil
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
      borderRadius: {
        '2xl': '1rem',
      },
    },
  },
  plugins: [],
};
