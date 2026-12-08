import { router } from 'expo-router';
import { useWindowDimensions, View } from 'react-native';
import { useApp } from '../context';
import { AppShell } from '../components/app/AppShell';
import { Txt } from '../components/ui/Txt';
import { StoneButton } from '../components/ui/StoneButton';
export default function Home() {
  const { t, lang } = useApp();
  const wide = useWindowDimensions().width >= 768;
  return (
    <AppShell>
      <Txt size={42}>{t.appName}</Txt>
      <Txt>{t.landingLead}</Txt>
      <View style={{ width: '100%', flexDirection: wide ? (lang === 'ar' ? 'row-reverse' : 'row') : 'column', gap: 28, paddingTop: 20 }}>
        <View style={{ flex: wide ? 1 : undefined, alignItems: 'center', gap: 12 }}>
          <Txt size={26}>{t.together}</Txt><Txt>{t.localHelp}</Txt>
          <StoneButton tone="attention" onClick={() => router.push('/local')}>{t.onePhone}</StoneButton>
        </View>
        <View style={{ flex: wide ? 1 : undefined, alignItems: 'center', gap: 12 }}>
          <Txt size={26}>{t.apart}</Txt><Txt>{t.onlineHelp}</Txt>
          <StoneButton tone="attention" onClick={() => router.push('/create')}>{t.createRoom}</StoneButton>
        </View>
      </View>
    </AppShell>
  );
}
