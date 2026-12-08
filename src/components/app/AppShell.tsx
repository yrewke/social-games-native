import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { useApp } from '../../context';
import { Txt } from '../ui/Txt';
import { QuietButton } from '../ui/QuietButton';
const logo = require('../../../../src/assets/brand/irewak-logo.svg');
export function AppShell({ children }: { children: ReactNode }) {
  const { dark, t, toggle } = useApp();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: dark ? '#101319' : '#F1F4F8' }}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 1, alignItems: 'center', padding: 24, gap: 16 }}>
        <View style={{ width: '100%', maxWidth: 1100, alignItems: 'center', gap: 16 }}>
          <View style={{ alignSelf: 'flex-end' }}><QuietButton onClick={toggle}>{t.switchLang}</QuietButton></View>
          {children}
        </View>
        <View style={{ flex: 1, minHeight: 32 }} />
        <View style={{ alignItems: 'center', gap: 8 }}>
          <Image source={logo} style={{ width: 36, height: 36 }} accessibilityLabel="IREWAK" />
          <Txt size={14} ltr>{t.credit}</Txt>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
