import { useEffect, useState } from 'react';
import { Share } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import * as Clipboard from 'expo-clipboard';
import { useRoomGame } from '@shared/hooks/useRoomGame';
import { ensureUser } from '../../services/firebase';
import { AvatarPicker, Button, Field, Page, Txt, useApp, useSaved } from '../../ui';
import { Game } from '../../game';

export default function RoomRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useApp();
  const [uid, setUid] = useState('');
  const [error, setError] = useState(false);
  useEffect(() => { ensureUser().then((u) => setUid(u.uid), () => setError(true)); }, []);
  return <Page>{error ? <><Txt>{t.somethingWrong}</Txt><Button label={t.retry} onPress={() => { setError(false); ensureUser().then((u) => setUid(u.uid), () => setError(true)); }} /></> : uid && id ? <Room id={id} uid={uid} /> : <Txt>{t.loading}</Txt>}</Page>;
}
function Room({ id, uid }: { id: string; uid: string }) {
  const { t } = useApp();
  const r = useRoomGame(id, uid);
  const [name, setName] = useSaved('qgames.name', '');
  const [avatar, setAvatar] = useSaved('qgames.avatar', 'rat');
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const link = `https://social-games.pages.dev/room/#${id}`;
  if (r.status === 'loading') return <Txt>{t.loading}</Txt>;
  if (r.status === 'requested') return <Txt>{t.requestSent}</Txt>;
  if (r.status === 'notFound') return <><Txt>{t.roomNotFound}</Txt><Button label={t.newRoom} onPress={() => router.replace('/create')} /></>;
  if (r.status === 'error') return <><Txt>{t.somethingWrong}</Txt><Button label={t.retry} onPress={() => router.replace({ pathname: '/room/[id]', params: { id } })} /></>;
  if (r.status === 'outsider') return <><Txt size={32}>{t.joinTitle}</Txt><Field label={t.yourName} value={name} onChangeText={setName} maxLength={24} /><AvatarPicker value={avatar} onChange={setAvatar} /><Button label={busy ? t.working : t.joinRoom} disabled={busy || !name.trim()} onPress={async () => { setBusy(true); setFailed(false); try { await r.join(name, avatar); } catch { setFailed(true); } finally { setBusy(false); } }} />{(failed || r.error) && <Txt>{t.somethingWrong}</Txt>}</>;
  const room = r.room!;
  return <>{r.requests.map((request) => <ViewRequest key={request.uid} name={request.name} approve={() => r.approve(request)} />)}{room.phase === 'lobby' ? <><Txt size={32}>{room.name || t.players}</Txt><Txt>{t.invite}</Txt><Txt>{link}</Txt><Button label={copied ? t.copied : t.copyLink} onPress={async () => { try { setCopied(await Clipboard.setStringAsync(link)); } catch { setFailed(true); } }} /><Button label={t.share} onPress={() => { Share.share({ message: link }).catch(() => setFailed(true)); }} /><Txt size={24}>{t.players}</Txt>{room.order.map((id) => <Txt key={id}>{room.members[id]}{id === uid ? ` (${t.you})` : ''}</Txt>)}<Button label={t.start} disabled={room.order.length < 2 || !r.game.state} onPress={() => r.game.start([])} />{room.order.length < 2 && <Txt>{t.waitingPlayers}</Txt>}</> : <Game game={r.game} onReset={() => router.replace('/create')} />}{(failed || r.error) && <Txt>{t.somethingWrong}</Txt>}</>;
}
function ViewRequest({ name, approve }: { name: string; approve: () => void }) {
  const { t } = useApp();
  return <><Txt>{name} {t.wantsToJoin}</Txt><Button label={t.letIn} onPress={approve} /></>;
}
