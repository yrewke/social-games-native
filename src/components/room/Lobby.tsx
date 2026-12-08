import { useWindowDimensions, View } from 'react-native';
import type { Player } from '@shared/game/engine';
import { useApp } from '../../context';
import { StoneButton } from '../ui/StoneButton';
import { Txt } from '../ui/Txt';
import { InviteLink } from './InviteLink';
import { PlayerList } from './PlayerList';
export function Lobby({ roomName, link, players, me, onStart, ready = true }: { roomName: string; link: string; players: Player[]; me: string; onStart: () => void; ready?: boolean }) {
  const { t, lang } = useApp();
  const wide = useWindowDimensions().width >= 768;
  return (
    <View style={{ width: '100%', alignItems: 'center', gap: 20 }}>
      {!!roomName && <Txt size={32}>{roomName}</Txt>}
      <View style={{ width: '100%', flexDirection: wide ? (lang === 'ar' ? 'row-reverse' : 'row') : 'column', gap: 24, alignItems: 'center' }}>
        <View style={{ flex: wide ? 1 : undefined, width: wide ? undefined : '100%' }}><InviteLink url={link} title={roomName || t.appName} /></View>
        <View style={{ flex: wide ? 1 : undefined, width: wide ? undefined : '100%' }}><PlayerList players={players} me={me} /></View>
      </View>
      <StoneButton tone="attention" disabled={players.length < 2 || !ready} onClick={onStart}>{t.start}</StoneButton>
      {players.length < 2 && <Txt>{t.waitingPlayers}</Txt>}
    </View>
  );
}
