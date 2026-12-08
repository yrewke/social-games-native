import { useState } from 'react';
import { View } from 'react-native';
import type { JoinRequest } from '@shared/services/rooms';
import { useApp } from '../../context';
import { Avatar } from '../ui/Avatar';
import { StoneButton } from '../ui/StoneButton';
import { Txt } from '../ui/Txt';
export function JoinRequests({ requests, onApprove }: { requests: JoinRequest[]; onApprove: (r: JoinRequest) => unknown }) {
  const { t, lang } = useApp();
  const [busy, setBusy] = useState<string | null>(null);
  return <View style={{ gap: 12 }}>{requests.map((r) => (
    <View key={r.uid} style={{ flexDirection: lang === 'ar' ? 'row-reverse' : 'row', alignItems: 'center', gap: 8 }}>
      <Avatar avatar={r.avatar} name={r.name} size={40} />
      <Txt>{r.name} {t.wantsToJoin}</Txt>
      <StoneButton tone="active" disabled={busy !== null} onClick={async () => {
        setBusy(r.uid); try { await onApprove(r); } finally { setBusy(null); }
      }}>{busy === r.uid ? t.working : t.letIn}</StoneButton>
    </View>
  ))}</View>;
}
