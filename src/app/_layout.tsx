import '../setup';
import { Stack, useRouter } from 'expo-router';
import * as Linking from 'expo-linking';
import { useEffect } from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { AppProvider } from '../context';
import { roomIdFromUrl } from '../links';

void SplashScreen.preventAutoHideAsync();

export default function Layout() {
  const router = useRouter();
  const [loaded, fontError] = useFonts({
    Rounded: require('../../assets/fonts/SomarRounded-Regular.otf'),
    RoundedMedium: require('../../assets/fonts/SomarRounded-Medium.otf'),
    RoundedBold: require('../../assets/fonts/SomarRounded-Bold.otf'),
    SansBold: require('../../assets/fonts/SomarSans-Bold.otf'),
    SansBlack: require('../../assets/fonts/SomarSans-Black.otf'),
  });
  useEffect(() => { if (loaded) void SplashScreen.hideAsync(); }, [loaded]);
  useEffect(() => {
    const open = (url: string | null) => {
      const id = roomIdFromUrl(url);
      if (id) router.push({ pathname: '/room/[id]', params: { id } });
    };
    Linking.getInitialURL().then(open);
    const listener = Linking.addEventListener('url', ({ url }) => open(url));
    return () => listener.remove();
  }, [router]);
  if (fontError) throw fontError;
  if (!loaded) return null;
  return <AppProvider><Stack screenOptions={{ headerShown: false }} /></AppProvider>;
}
