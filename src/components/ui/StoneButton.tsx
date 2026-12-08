import type { ReactNode } from 'react';
import { Pressable } from 'react-native';
import { useApp } from '../../context';
import { Txt } from './Txt';
export function StoneButton({ children, onClick, disabled, tone = 'action', accessibilityLabel }: {
  children: ReactNode; onClick: () => void; disabled?: boolean; tone?: 'action' | 'attention' | 'active'; shape?: 'horizontal' | 'compact'; accessibilityLabel?: string;
}) {
  const { dark } = useApp();
  const fill = tone === 'attention' ? '#F4CF58' : tone === 'active' ? '#2BAA88' : dark ? '#6F80B3' : '#47598E';
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel ?? (typeof children === 'string' ? children : undefined)}
      accessibilityState={{ disabled: !!disabled }} disabled={disabled} onPress={onClick}
      style={{ minHeight: 48, minWidth: 100, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24, paddingVertical: 8, backgroundColor: fill, borderTopLeftRadius: 26, borderTopRightRadius: 15, borderBottomLeftRadius: 14, borderBottomRightRadius: 25, opacity: disabled ? 0.5 : 1 }}>
      {typeof children === 'string' ? <Txt color={tone === 'action' && !dark ? '#FFFFFF' : '#101319'}>{children}</Txt> : children}
    </Pressable>
  );
}
