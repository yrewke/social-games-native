import { View } from 'react-native';
import { useApp } from '../../context';
import { Txt } from '../ui/Txt';
import { StoneButton } from '../ui/StoneButton';
export function GameOver({ cardsPlayed, onPlayAgain }: { cardsPlayed: number; onPlayAgain: () => void }) {
  const { t } = useApp();
  return <View style={{ alignItems: 'center', gap: 16 }}><Txt size={40}>{t.gameOver}</Txt><Txt>{cardsPlayed} {t.cardsPlayed}</Txt><StoneButton tone="attention" onClick={onPlayAgain}>{t.playAgain}</StoneButton></View>;
}
