import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Txt } from './Txt';
import { StoneButton } from './StoneButton';
export function StatusMessage({ children, action }: { children: ReactNode; action?: { label: string; onClick: () => void } }) {
  return <View style={{ alignItems: 'center', gap: 16 }}><Txt>{children}</Txt>{action && <StoneButton onClick={action.onClick}>{action.label}</StoneButton>}</View>;
}
