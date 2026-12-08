import { useEffect, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { useRoomGame } from '@shared/hooks/useRoomGame';
import { ensureUser } from '../../services/firebase';
import { useApp } from '../../context';
import { AppShell } from '../../components/app/AppShell';
import { GameScreen } from '../../components/game/GameScreen';
import { JoinForm } from '../../components/room/JoinForm';
import { JoinRequests } from '../../components/room/JoinRequests';
import { Lobby } from '../../components/room/Lobby';
import { StatusMessage } from '../../components/ui/StatusMessage';
import { Txt } from '../../components/ui/Txt';

export default function RoomRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useApp();
  const [uid, setUid] = useState('');
  const [error, setError] = useState(false);
  const signIn = () => { setError(false); ensureUser().then((u) => setUid(u.uid), () => setError(true)); };
  useEffect(signIn, []);
  return <AppShell>{error ? <StatusMessage action={{ label: t.retry, onClick: signIn }}>{t.somethingWrong}</StatusMessage>
    : uid && id ? <Room id={id} uid={uid} /> : <StatusMessage>{t.loading}</StatusMessage>}</AppShell>;
}
function Room({ id, uid }: { id: string; uid: string }) {
  const { t } = useApp();
  const r = useRoomGame(id, uid);
  if (r.status === 'loading') return <StatusMessage>{t.loading}</StatusMessage>;
  if (r.status === 'requested') return <StatusMessage>{t.requestSent}</StatusMessage>;
  if (r.status === 'notFound') return <StatusMessage action={{ label: t.newRoom, onClick: () => router.replace('/create') }}>{t.roomNotFound}</StatusMessage>;
  if (r.status === 'error') return <StatusMessage action={{ label: t.retry, onClick: () => router.replace({ pathname: '/room/[id]', params: { id } }) }}>{t.somethingWrong}</StatusMessage>;
  if (r.status === 'outsider') return <><JoinForm onJoin={r.join} />{r.error && <Txt>{t.somethingWrong}</Txt>}</>;
  const room = r.room!;
  const players = room.order.map((playerId) => ({ id: playerId, name: room.members[playerId], avatar: room.avatars?.[playerId] }));
  return <>
    <JoinRequests requests={r.requests} onApprove={r.approve} />
    {room.phase === 'lobby' ? <Lobby roomName={room.name} link={`https://social-games.pages.dev/room/#${id}`} players={players} me={uid} ready={!!r.game.state} onStart={() => r.game.start([])} />
      : r.game.state ? <GameScreen game={r.game} onReset={() => router.replace('/create')} /> : <StatusMessage>{r.error ? t.somethingWrong : t.loading}</StatusMessage>}
    {r.error && <Txt>{t.somethingWrong}</Txt>}
  </>;
}
