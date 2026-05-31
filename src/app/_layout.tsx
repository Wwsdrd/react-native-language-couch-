import "../../global.css";

import { useEffect } from "react";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";

import { colors, useAppFonts } from "@/theme";

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useAppFonts();

  useEffect(() => {
    if (fontsLoaded || fontError) {
      void SplashScreen.hideAsync();
    }
  }, [fontError, fontsLoaded]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <Stack
      screenOptions={{
        contentStyle: { backgroundColor: colors.neutral.background },
        headerShadowVisible: false,
        headerStyle: { backgroundColor: colors.neutral.background },
        headerTintColor: colors.neutral.textPrimary,
        headerTitleStyle: {
          color: colors.neutral.textPrimary,
          fontFamily: "Poppins",
          fontWeight: "700",
        },
      }}
    />
  );
}
