export const colors = {
  brand: {
    linguaPurple: "#6C4EF5",
    linguaDeepPurple: "#5B3BF6",
    linguaBlue: "#4D8BFF",
    linguaGreen: "#21C16B",
  },
  semantic: {
    success: "#21C16B",
    warning: "#FFC800",
    streak: "#FF8A00",
    error: "#FF4D4F",
    info: "#4D8BFF",
  },
  neutral: {
    textPrimary: "#0D132B",
    textSecondary: "#6B7280",
    border: "#E5E7EB",
    surface: "#F6F7FB",
    background: "#FFFFFF",
  },
} as const;

export const typography = {
  fontFamily: {
    poppins: "Poppins",
    fallback: "System",
  },
  h1: {
    role: "Page / Screen Title",
    fontSize: 32,
    fontWeight: "700",
    fontWeightName: "Bold",
    lineHeightRatio: 1.2,
    lineHeight: 38.4,
  },
  h2: {
    role: "Section Title",
    fontSize: 24,
    fontWeight: "600",
    fontWeightName: "SemiBold",
    lineHeightRatio: 1.3,
    lineHeight: 31.2,
  },
  h3: {
    role: "Card / Module Title",
    fontSize: 20,
    fontWeight: "600",
    fontWeightName: "SemiBold",
    lineHeightRatio: 1.3,
    lineHeight: 26,
  },
  h4: {
    role: "Subheading",
    fontSize: 16,
    fontWeight: "500",
    fontWeightName: "Medium",
    lineHeightRatio: 1.4,
    lineHeight: 22.4,
  },
  bodyLarge: {
    role: "Important content",
    fontSize: 16,
    fontWeight: "400",
    fontWeightName: "Regular",
    lineHeightRatio: 1.6,
    lineHeight: 25.6,
  },
  bodyMedium: {
    role: "Body text",
    fontSize: 14,
    fontWeight: "400",
    fontWeightName: "Regular",
    lineHeightRatio: 1.6,
    lineHeight: 22.4,
  },
  bodySmall: {
    role: "Supporting text",
    fontSize: 13,
    fontWeight: "400",
    fontWeightName: "Regular",
    lineHeightRatio: 1.6,
    lineHeight: 20.8,
  },
  caption: {
    role: "Labels, meta text",
    fontSize: 11,
    fontWeight: "400",
    fontWeightName: "Regular",
    lineHeightRatio: 1.4,
    lineHeight: 15.4,
  },
} as const;

export const theme = {
  colors,
  typography,
} as const;
