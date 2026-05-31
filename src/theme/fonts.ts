import { useFonts } from "expo-font";

export const fontFamilies = {
  poppins: "Poppins",
  fallback: "System",
} as const;

const fontAssets = {
  // Add local Poppins font files here when available, for example:
  // Poppins: require("../../assets/fonts/Poppins-Regular.ttf"),
  // "Poppins-Medium": require("../../assets/fonts/Poppins-Medium.ttf"),
  // "Poppins-SemiBold": require("../../assets/fonts/Poppins-SemiBold.ttf"),
  // "Poppins-Bold": require("../../assets/fonts/Poppins-Bold.ttf"),
};

export function useAppFonts() {
  return useFonts(fontAssets);
}
