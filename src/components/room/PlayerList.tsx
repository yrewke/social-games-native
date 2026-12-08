import { View } from 'react-native';
import type { Player } from '@shared/game/engine';
import { useApp } from '../../context';
import { Avatar } from '../ui/Avatar';
import { Txt } from '../ui/Txt';
export function PlayerList({ players, me }: { players: Player[]; me: string }) {
  const { t, lang } = useApp();
  return (
    <View style={{ alignItems: 'center', gap: 10 }}>
      <Txt>{t.players} · {players.length}</Txt>
      {players.map((p) => (
        <View key={p.id} style={{ flexDirection: lang === 'ar' ? 'row-reverse' : 'row', alignItems: 'center', gap: 8 }}>
          <Avatar avatar={p.avatar} name={p.name} size={40} />
          <Txt>{p.name}{p.id === me ? ` (${t.you})` : ''}</Txt>
        </View>
      ))}
    </View>
  );
}
