import { View } from 'react-native';
import { useApp } from '../../context';
import { Avatar } from '../ui/Avatar';
import { Txt } from '../ui/Txt';
export function TurnHeader({ playerName, avatar, cardsLeft }: { playerName: string; avatar?: string; cardsLeft: number }) {
  const { t, lang } = useApp();
  return (
    <View style={{ alignItems: 'center', gap: 6 }}>
      <Txt size={15}>{t.turnOf}</Txt>
      <View style={{ flexDirection: lang === 'ar' ? 'row-reverse' : 'row', alignItems: 'center', gap: 10 }}>
        <Avatar avatar={avatar} name={playerName} size={48} />
        <Txt size={26}>{playerName}</Txt>
      </View>
      <Txt size={15}>{cardsLeft} {t.cardsLeft}</Txt>
    </View>
  );
}
