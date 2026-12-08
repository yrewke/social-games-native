import { useState } from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';
import { PACKS, getPack } from '@shared/content/packs';
import { randomZodiac } from '@shared/lib/avatars';
import { createRoom, DEFAULT_TURN_SECONDS } from '@shared/services/rooms';
import { useApp, useSaved } from '../../context';
import { ensureUser } from '../../services/firebase';
import { PackPicker } from '../game/PackPicker';
import { AvatarPicker } from '../ui/AvatarPicker';
import { TextField } from '../ui/TextField';
import { StoneButton } from '../ui/StoneButton';
import { Txt } from '../ui/Txt';
export function CreateRoom({ uid, onCreated }: { uid: string; onCreated: (id: string) => void }) {
  const { t, lang, dark } = useApp();
  const wide = useWindowDimensions().width >= 768;
  const [name, setName] = useSaved('qgames.name', '');
  const [avatar, setAvatar] = useSaved('qgames.avatar', randomZodiac);
  const [roomName, setRoomName] = useState('');
  const [pack, setPack] = useState(PACKS[0].id);
  const [timer, setTimer] = useState(DEFAULT_TURN_SECONDS);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <View style={{ width: '100%', alignItems: 'center', gap: 20 }}>
      <Txt size={32}>{t.createTitle}</Txt>
      <View style={{ width: '100%', flexDirection: wide ? (lang === 'ar' ? 'row-reverse' : 'row') : 'column', gap: 24 }}>
        <View style={{ flex: wide ? 1 : undefined, gap: 16, alignItems: 'center' }}>
          <TextField label={t.yourName} value={name} onChangeText={setName} maxLength={24} />
          <AvatarPicker value={avatar} onChange={setAvatar} />
          <TextField label={t.roomName} value={roomName} onChangeText={setRoomName} maxLength={40} />
        </View>
        <View style={{ flex: wide ? 1 : undefined, gap: 12 }}>
          <PackPicker value={pack} onChange={setPack} />
          <Txt size={24}>{t.turnTimer}</Txt>
          <View style={{ flexDirection: lang === 'ar' ? 'row-reverse' : 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 }}>
            {[0, 180, 300, 600].map((seconds) => (
              <Pressable key={seconds} accessibilityRole="radio" accessibilityState={{ checked: timer === seconds }} onPress={() => setTimer(seconds)}
                style={{ minHeight: 44, justifyContent: 'center', paddingHorizontal: 14, borderRadius: 22, backgroundColor: timer === seconds ? '#2BAA88' : dark ? '#303845' : '#DFE5EC' }}>
                <Txt size={15} color={timer === seconds ? '#101319' : undefined}>{timer === seconds ? '✓ ' : ''}{seconds ? `${seconds / 60} ${t.minutes}` : t.timerOff}</Txt>
              </Pressable>
            ))}
          </View>
        </View>
      </View>
      <StoneButton tone="attention" disabled={busy || !name.trim()} onClick={async () => {
        setBusy(true); setFailed(false);
        setAvatar(avatar);
        try { const userId = uid || (await ensureUser()).uid; onCreated(await createRoom({ uid: userId, playerName: name, avatar, roomName, lang, pack: getPack(pack), turnSeconds: timer })); }
        catch { setFailed(true); } finally { setBusy(false); }
      }}>{busy ? t.working : t.createRoom}</StoneButton>
      {failed && <Txt>{t.somethingWrong}</Txt>}
    </View>
  );
}
