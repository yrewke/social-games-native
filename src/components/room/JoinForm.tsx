import { useState } from 'react';
import { View } from 'react-native';
import { randomZodiac } from '@shared/lib/avatars';
import { useApp, useSaved } from '../../context';
import { AvatarPicker } from '../ui/AvatarPicker';
import { TextField } from '../ui/TextField';
import { StoneButton } from '../ui/StoneButton';
import { Txt } from '../ui/Txt';
export function JoinForm({ onJoin }: { onJoin: (name: string, avatar: string) => Promise<void> }) {
  const { t } = useApp();
  const [name, setName] = useSaved('qgames.name', '');
  const [avatar, setAvatar] = useSaved('qgames.avatar', randomZodiac);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <View style={{ width: '100%', maxWidth: 480, alignItems: 'center', gap: 16 }}>
      <Txt size={32}>{t.joinTitle}</Txt><TextField label={t.yourName} value={name} onChangeText={setName} maxLength={24} />
      <AvatarPicker value={avatar} onChange={setAvatar} />
      <StoneButton tone="attention" disabled={busy || !name.trim()} onClick={async () => {
        setBusy(true); setFailed(false);
        setAvatar(avatar);
        try { await onJoin(name, avatar); } catch { setFailed(true); } finally { setBusy(false); }
      }}>{busy ? t.working : t.joinRoom}</StoneButton>
      {failed && <Txt>{t.somethingWrong}</Txt>}
    </View>
  );
}
