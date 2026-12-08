import { useState } from 'react';
import { router } from 'expo-router';
import { PACKS, getPack } from '@shared/content/packs';
import { createRoom, DEFAULT_TURN_SECONDS } from '@shared/services/rooms';
import { ensureUser } from '../services/firebase';
import { AvatarPicker, Button, Field, PackPicker, Page, Txt, useApp, useSaved } from '../ui';

export default function Create() {
  const { t, lang } = useApp();
  const [name, setName] = useSaved('qgames.name', '');
  const [avatar, setAvatar] = useSaved('qgames.avatar', 'rat');
  const [roomName, setRoomName] = useState('');
  const [pack, setPack] = useState(PACKS[0].id);
  const [timer, setTimer] = useState(DEFAULT_TURN_SECONDS);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const submit = async () => {
    setBusy(true); setError(false);
    try { const user = await ensureUser(); const id = await createRoom({ uid: user.uid, playerName: name, avatar, roomName, lang, pack: getPack(pack), turnSeconds: timer }); router.replace({ pathname: '/room/[id]', params: { id } }); }
    catch { setError(true); } finally { setBusy(false); }
  };
  return <Page><Txt size={32}>{t.createTitle}</Txt><Field label={t.yourName} value={name} onChangeText={setName} maxLength={24} /><AvatarPicker value={avatar} onChange={setAvatar} /><Field label={t.roomName} value={roomName} onChangeText={setRoomName} maxLength={40} /><PackPicker value={pack} onChange={setPack} /><Txt size={24}>{t.turnTimer}</Txt>{[0, 180, 300, 600].map((s) => <Button key={s} label={s ? `${s / 60} ${t.minutes}` : t.timerOff} selected={timer === s} onPress={() => setTimer(s)} />)}<Button label={busy ? t.working : t.createRoom} disabled={busy || !name.trim()} onPress={submit} />{error && <Txt>{t.somethingWrong}</Txt>}</Page>;
}
