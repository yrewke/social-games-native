import { useState } from 'react';
import { View } from 'react-native';
import { randomId } from '@shared/lib/random';
import { randomZodiac } from '@shared/lib/avatars';
import type { Player } from '@shared/game/engine';
import { useApp } from '../../context';
import { Avatar } from '../ui/Avatar';
import { TextField } from '../ui/TextField';
import { StoneButton } from '../ui/StoneButton';
import { QuietButton } from '../ui/QuietButton';
import { Txt } from '../ui/Txt';
export function PlayerSetup({ onStart }: { onStart: (players: Player[]) => void }) {
  const { t, lang } = useApp();
  const [players, setPlayers] = useState<Player[]>([]);
  const [name, setName] = useState('');
  return (
    <View style={{ width: '100%', alignItems: 'center', gap: 12 }}>
      <TextField label={t.playerName} value={name} onChangeText={setName} maxLength={24} />
      <StoneButton disabled={!name.trim()} onClick={() => {
        setPlayers([...players, { id: randomId(), name: name.trim(), avatar: randomZodiac() }]);
        setName('');
      }}>{t.add}</StoneButton>
      {players.map((player) => (
        <View key={player.id} style={{ flexDirection: lang === 'ar' ? 'row-reverse' : 'row', alignItems: 'center', gap: 8 }}>
          <Avatar avatar={player.avatar} name={player.name} size={36} />
          <Txt>{player.name}</Txt>
          <QuietButton accessibilityLabel={`${t.remove} ${player.name}`} onClick={() => setPlayers(players.filter((p) => p.id !== player.id))}>×</QuietButton>
        </View>
      ))}
      <StoneButton tone="attention" disabled={players.length < 2} onClick={() => onStart(players)}>{t.start}</StoneButton>
      {players.length < 2 && <Txt size={15}>{t.needTwo}</Txt>}
    </View>
  );
}
