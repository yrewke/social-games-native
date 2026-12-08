import { useState } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { PACKS } from '@shared/content/packs';
import { useLocalGame } from '@shared/hooks/useLocalGame';
import { useApp } from '../context';
import { AppShell } from '../components/app/AppShell';
import { GameScreen } from '../components/game/GameScreen';
import { PackPicker } from '../components/game/PackPicker';
import { PlayerSetup } from '../components/game/PlayerSetup';
import { Txt } from '../components/ui/Txt';
export default function Local() {
  const { t, lang } = useApp();
  const wide = useWindowDimensions().width >= 768;
  const [pack, setPack] = useState(PACKS[0]);
  const game = useLocalGame(pack);
  return (
    <AppShell>
      {game.state ? <GameScreen game={game} /> : <>
        <Txt size={32}>{t.setupTitle}</Txt><Txt>{t.setupHelp}</Txt>
        <View style={{ width: '100%', flexDirection: wide ? (lang === 'ar' ? 'row-reverse' : 'row') : 'column', gap: 24 }}>
          <View style={{ flex: wide ? 1 : undefined }}><PackPicker value={pack.id} onChange={(id) => setPack(PACKS.find((p) => p.id === id)!)} /></View>
          <View style={{ flex: wide ? 1 : undefined }}><PlayerSetup onStart={game.start} /></View>
        </View>
      </>}
    </AppShell>
  );
}
