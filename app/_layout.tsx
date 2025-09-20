import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from "react";
import { ActivityIndicator } from "react-native";

// SplashScreen.setOptions({
//   duration: 1000,
//   fade: true,
// });


SplashScreen.preventAutoHideAsync()

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "Nunito-Regular": require("@/assets/fonts/Nunito-Regular.ttf"),
    "Nunito-Bold": require("@/assets/fonts/Nunito-Bold.ttf"),
    "Nunito-Light": require("@/assets/fonts/Nunito-Light.ttf"),
    "Nunito-Medium": require("@/assets/fonts/Nunito-Medium.ttf"),
    "Nunito-SemiBold": require("@/assets/fonts/Nunito-SemiBold.ttf"),
    "Nunito-ExtraBold": require("@/assets/fonts/Nunito-ExtraBold.ttf"),
    "Nunito-Black": require("@/assets/fonts/Nunito-Black.ttf"),
    "Nunito-Italic": require("@/assets/fonts/Nunito-Italic.ttf"),
    "Nunito-BoldItalic": require("@/assets/fonts/Nunito-BoldItalic.ttf"),
    "Nunito-LightItalic": require("@/assets/fonts/Nunito-LightItalic.ttf"),
    "Nunito-MediumItalic": require("@/assets/fonts/Nunito-MediumItalic.ttf"),
    "Nunito-SemiBoldItalic": require("@/assets/fonts/Nunito-SemiBoldItalic.ttf"),
    "Nunito-ExtraBoldItalic": require("@/assets/fonts/Nunito-ExtraBoldItalic.ttf"),
    "Nunito-BlackItalic": require("@/assets/fonts/Nunito-BlackItalic.ttf"),
    "SpaceMono-Regular": require("@/assets/fonts/SpaceMono-Regular.ttf"),
  });

  useEffect(() => {
    async function hideSplash() {
      try {
        if (fontsLoaded) {
          await SplashScreen.hideAsync();
        }
      } catch (error) {
        console.warn('Error hiding splash screen:', error);
        await SplashScreen.hideAsync();
      }
    }

    hideSplash();
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="onboarding" />
      <Stack.Screen name="auth" />
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
