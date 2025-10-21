"use client";

import { createTheme } from "@heroui/react";

export const libertarianTheme = createTheme({
  type: "dark",
  theme: {
    colors: {
      background: "#0A0A0A",
      foreground: "#F5F5F5",
      primary: "#FFD700",
      secondary: "#3A86FF",
      focus: "#FFD700",
      danger: "#FF1744",
      success: "#00C853",
      border: "#1C1C1C",
    },
    font: {
      sans: "Inter, system-ui, sans-serif",
    },
    layout: {
      radius: {
        medium: "1rem",
      },
    },
  },
});
