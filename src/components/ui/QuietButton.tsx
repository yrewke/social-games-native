import type { ReactNode } from 'react';
import { Pressable } from 'react-native';
import { Txt } from './Txt';
export function QuietButton({ children, onClick, disabled, accessibilityLabel }: { children: ReactNode; onClick: () => void; disabled?: boolean; accessibilityLabel?: string }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel ?? (typeof children === 'string' ? children : undefined)}
      accessibilityState={{ disabled: !!disabled }} disabled={disabled} onPress={onClick}
      style={{ minHeight: 44, minWidth: 44, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 10, opacity: disabled ? 0.5 : 1 }}>
      {typeof children === 'string' ? <Txt size={15}>{children}</Txt> : children}
    </Pressable>
  );
}
