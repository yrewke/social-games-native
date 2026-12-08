import { useState } from 'react';
import { Share, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { useApp } from '../../context';
import { QuietButton } from '../ui/QuietButton';
import { Txt } from '../ui/Txt';
export function InviteLink({ url, title }: { url: string; title: string }) {
  const { t } = useApp();
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <View style={{ alignItems: 'center', gap: 8, width: '100%' }}>
      <Txt>{t.invite}</Txt><Txt ltr>{url}</Txt>
      <QuietButton onClick={async () => {
        setFailed(false);
        try { const ok = await Clipboard.setStringAsync(url); setCopied(ok); setFailed(!ok); } catch { setFailed(true); }
      }}>{copied ? t.copied : t.copyLink}</QuietButton>
      <QuietButton onClick={() => { Share.share({ title, message: url }).catch(() => setFailed(true)); }}>{t.share}</QuietButton>
      {failed && <Txt>{t.copyFailed}</Txt>}
    </View>
  );
}
