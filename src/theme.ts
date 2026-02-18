export const theme = {
  colors: {
    light: {
      primary: "222 89% 55%",
      secondary: "262 83% 58%",
      accent: "160 84% 39%",
      background: "0 0% 100%",
      surface: "210 20% 98%",
      heading: "222 47% 11%",
      body: "215 16% 47%",
      border: "214 32% 91%",
    },
  },
  radius: {
    sm: "0.375rem",
    md: "0.5rem",
    lg: "0.75rem",
    xl: "1rem",
  },
  shadow: {
    sm: "0 1px 2px rgba(0,0,0,0.05)",
    md: "0 4px 6px rgba(0,0,0,0.1)",
    lg: "0 10px 15px rgba(0,0,0,0.15)",
  },
  container: { maxWidth: "1200px" },
  fontSans: "Inter, sans-serif",
} as const;
