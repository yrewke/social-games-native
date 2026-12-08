import type { ReactNode } from 'react';
import { Text } from 'react-native';
import { useApp } from '../../context';
export function Txt({ children, size = 17, color, ltr = false }: { children: ReactNode; size?: number; color?: string; ltr?: boolean }) {
  const { lang, dark } = useApp();
  const rtl = lang === 'ar' && !ltr;
  return <Text style={{ color: color ?? (dark ? '#E8EDF2' : '#1E2833'), textAlign: 'center', writingDirection: rtl ? 'rtl' : 'ltr', fontSize: size,
    lineHeight: size * (size > 20 ? (rtl ? 1.45 : 1.2) : (rtl ? 1.8 : 1.6)),
    fontFamily: size >= 40 ? 'SansBlack' : size > 20 ? 'SansBold' : size < 16 ? 'RoundedMedium' : 'Rounded' }}>{children}</Text>;
}
