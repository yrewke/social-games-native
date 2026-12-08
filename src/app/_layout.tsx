import '../setup';
import { Stack, useRouter } from 'expo-router';
import * as Linking from 'expo-linking';
import { useEffect } from 'react';
import { AppProvider } from '../ui';
import { roomIdFromUrl } from '../links';

export default function Layout() {
  const router = useRouter();
  useEffect(() => {
    const open = (url: string | null) => {
      const id = roomIdFromUrl(url);
      if (id) router.push({ pathname: '/room/[id]', params: { id } });
    };
    Linking.getInitialURL().then(open);
    const listener = Linking.addEventListener('url', ({ url }) => open(url));
    return () => listener.remove();
  }, [router]);
  return <AppProvider><Stack screenOptions={{ headerShown: false }} /></AppProvider>;
}
