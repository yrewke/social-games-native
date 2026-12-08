import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { AccessibilityInfo, useColorScheme } from 'react-native';
import { strings } from '@shared/i18n/strings';
import type { Lang } from '@shared/game/engine';

type Context = { lang: Lang; t: typeof strings.en; toggle: () => void; dark: boolean; reduceMotion: boolean };
const AppContext = createContext<Context>(null!);
export const useApp = () => useContext(AppContext);
export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('ar');
  const [reduceMotion, setReduceMotion] = useState(false);
  const dark = useColorScheme() === 'dark';
  useEffect(() => {
    AsyncStorage.getItem('qgames.lang').then((value) => { if (value === 'ar' || value === 'en') setLang(value); });
    AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion);
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => subscription.remove();
  }, []);
  const toggle = () => setLang((previous) => {
    const next = previous === 'ar' ? 'en' : 'ar';
    void AsyncStorage.setItem('qgames.lang', next);
    return next;
  });
  return <AppContext.Provider value={{ lang, t: strings[lang], toggle, dark, reduceMotion }}>{children}</AppContext.Provider>;
}
export function useSaved(key: string, initial: string | (() => string)): [string, (value: string) => void] {
  const [value, setValue] = useState(initial);
  useEffect(() => { AsyncStorage.getItem(key).then((saved) => { if (saved !== null) setValue(saved); }); }, [key]);
  return [value, (next) => { setValue(next); void AsyncStorage.setItem(key, next); }];
}
