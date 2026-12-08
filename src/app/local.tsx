import { useState } from 'react';
import { PACKS } from '@shared/content/packs';
import { useLocalGame } from '@shared/hooks/useLocalGame';
import { randomId } from '@shared/lib/random';
import type { Player } from '@shared/game/engine';
import { Button, Field, Page, PackPicker, Txt, useApp } from '../ui';
import { Game } from '../game';

export default function Local() {
  const { t } = useApp();
  const [pack, setPack] = useState(PACKS[0]);
  const [players, setPlayers] = useState<Player[]>([]);
  const [name, setName] = useState('');
  const game = useLocalGame(pack);
  return <Page>{game.state ? <Game game={game} /> : <>
    <Txt size={32}>{t.setupTitle}</Txt><Txt>{t.setupHelp}</Txt>
    <PackPicker value={pack.id} onChange={(id) => setPack(PACKS.find((p) => p.id === id)!)} />
    <Field label={t.playerName} value={name} onChangeText={setName} maxLength={24} />
    <Button label={t.add} disabled={!name.trim()} onPress={() => { setPlayers([...players, { id: randomId(), name: name.trim() }]); setName(''); }} />
    {players.map((p) => <Button key={p.id} label={`${t.remove} ${p.name}`} onPress={() => setPlayers(players.filter((x) => x.id !== p.id))} quiet><Txt>{p.name}</Txt></Button>)}
    <Button label={t.start} disabled={players.length < 2} onPress={() => game.start(players)} />
    {players.length < 2 && <Txt>{t.needTwo}</Txt>}
  </>}</Page>;
}
