import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFonts } from 'expo-font';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Image, Pressable, ScrollView, Text, TextInput, useColorScheme, View, type TextInputProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image as Picture } from 'expo-image';
import { strings } from '@shared/i18n/strings';
import { PACKS } from '@shared/content/packs';
import { ZODIAC } from '@shared/lib/avatars';
import type { Lang } from '@shared/game/engine';

const avatars: Record<string, number> = {
  rat: require('../../public/avatars/rat.webp'), ox: require('../../public/avatars/ox.webp'), tiger: require('../../public/avatars/tiger.webp'),
  rabbit: require('../../public/avatars/rabbit.webp'), dragon: require('../../public/avatars/dragon.webp'), snake: require('../../public/avatars/snake.webp'),
  horse: require('../../public/avatars/horse.webp'), goat: require('../../public/avatars/goat.webp'), monkey: require('../../public/avatars/monkey.webp'),
  rooster: require('../../public/avatars/rooster.webp'), dog: require('../../public/avatars/dog.webp'), pig: require('../../public/avatars/pig.webp'),
};
const logo = require('../../src/assets/brand/irewak-logo.svg');
type Context = { lang: Lang; t: typeof strings.en; toggle: () => void; dark: boolean; reduceMotion: boolean };
const AppContext = createContext<Context>(null!);
export const useApp = () => useContext(AppContext);
export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('ar');
  const [reduceMotion, setReduceMotion] = useState(false);
  const dark = useColorScheme() === 'dark';
  useFonts({ Rounded: require('../assets/fonts/SomarRounded-Regular.otf'), RoundedMedium: require('../assets/fonts/SomarRounded-Medium.otf'), RoundedBold: require('../assets/fonts/SomarRounded-Bold.otf'), SansBold: require('../assets/fonts/SomarSans-Bold.otf'), SansBlack: require('../assets/fonts/SomarSans-Black.otf') });
  useEffect(() => { AsyncStorage.getItem('qgames.lang').then((v) => { if (v === 'ar' || v === 'en') setLang(v); }); AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion); const s = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion); return () => s.remove(); }, []);
  const toggle = () => setLang((v) => { const next = v === 'ar' ? 'en' : 'ar'; void AsyncStorage.setItem('qgames.lang', next); return next; });
  return <AppContext.Provider value={{ lang, t: strings[lang], toggle, dark, reduceMotion }}>{children}</AppContext.Provider>;
}
export function Txt({ children, size = 17, color }: { children: ReactNode; size?: number; color?: string }) {
  const { lang, dark } = useApp();
  return <Text style={{ color: color ?? (dark ? '#E8EDF2' : '#1E2833'), textAlign: 'center', writingDirection: lang === 'ar' ? 'rtl' : 'ltr', fontSize: size, lineHeight: size * (size > 20 ? (lang === 'ar' ? 1.45 : 1.2) : (lang === 'ar' ? 1.8 : 1.6)), fontFamily: size >= 40 ? 'SansBlack' : size > 20 ? 'SansBold' : size < 16 ? 'RoundedMedium' : 'Rounded' }}>{children}</Text>;
}
export function Page({ children }: { children: ReactNode }) {
  const { dark, t } = useApp();
  return <SafeAreaView style={{ flex: 1, backgroundColor: dark ? '#101319' : '#F1F4F8' }}><ScrollView contentContainerStyle={{ flexGrow: 1, alignItems: 'center', padding: 24, gap: 16 }} keyboardShouldPersistTaps="handled">{children}<View style={{ flex: 1, minHeight: 24 }} /><Picture source={logo} style={{ width: 36, height: 36 }} accessibilityLabel="IREWAK" /><Txt size={14}>{t.credit}</Txt></ScrollView></SafeAreaView>;
}
export function Button({ label, onPress, disabled, quiet, selected, children }: { label: string; onPress: () => void; disabled?: boolean; quiet?: boolean; selected?: boolean; children?: ReactNode }) {
  const { dark } = useApp();
  return <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled: !!disabled, selected: !!selected }} disabled={disabled} onPress={onPress} style={{ minHeight: 48, minWidth: 48, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 7, borderRadius: 18, backgroundColor: selected ? '#2BAA88' : quiet ? 'transparent' : dark ? '#6F80B3' : '#47598E', opacity: disabled ? 0.45 : 1 }}>{children ?? <Txt color={quiet ? undefined : selected || dark ? '#101319' : '#FFFFFF'}>{selected ? `✓ ${label}` : label}</Txt>}</Pressable>;
}
export function Field({ label, ...props }: TextInputProps & { label: string }) {
  const { lang, dark } = useApp();
  return <View style={{ width: '100%', maxWidth: 440, gap: 4 }}><Txt>{label}</Txt><TextInput {...props} accessibilityLabel={label} placeholder={label} placeholderTextColor={dark ? '#A7B3BE' : '#5F6B78'} style={{ minHeight: 48, borderWidth: 1, borderColor: dark ? '#A7B3BE' : '#5F6B78', borderRadius: 10, paddingHorizontal: 14, color: dark ? '#E8EDF2' : '#1E2833', fontFamily: 'Rounded', fontSize: 17, textAlign: lang === 'ar' ? 'right' : 'left', writingDirection: lang === 'ar' ? 'rtl' : 'ltr' }} /></View>;
}
export function PackPicker({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  const { t, lang } = useApp();
  return <><Txt size={24}>{t.pickPack}</Txt>{PACKS.map((p) => <Button key={p.id} label={`${p.title[lang]} · ${p.mode === 'ordered' ? t.packOrdered : t.packShuffle}`} selected={value === p.id} onPress={() => onChange(p.id)} />)}</>;
}
export function AvatarPicker({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  const { t, lang } = useApp();
  return <><Txt size={24}>{t.pickAvatar}</Txt><View style={{ flexDirection: lang === 'ar' ? 'row-reverse' : 'row', flexWrap: 'wrap', justifyContent: 'center', maxWidth: 400 }}>{ZODIAC.map((z) => <Pressable accessibilityRole="button" accessibilityLabel={z[lang]} accessibilityState={{ selected: value === z.id }} key={z.id} onPress={() => onChange(z.id)} style={{ padding: 4, borderWidth: value === z.id ? 3 : 0, borderColor: '#2BAA88', borderRadius: 40, minWidth: 56, minHeight: 56 }}><Image source={avatars[z.id]} style={{ width: 48, height: 48 }} /></Pressable>)}</View></>;
}
export function useSaved(key: string, initial: string): [string, (value: string) => void] {
  const [value, setValue] = useState(initial);
  useEffect(() => { AsyncStorage.getItem(key).then((v) => { if (v !== null) setValue(v); }); }, [key]);
  return [value, (v) => { setValue(v); void AsyncStorage.setItem(key, v); }];
}
