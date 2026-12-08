import { useEffect, useRef, useState } from 'react';
import { Alert, Animated, View } from 'react-native';
import type { GameController } from '@shared/game/controller';
import { currentPlayer, nextOrderedCard, remaining, renderText } from '@shared/game/engine';
import { Button, Txt, useApp } from './ui';

export function Game({ game, onReset }: { game: GameController; onReset?: () => void }) {
  const { t, lang } = useApp();
  const [now, setNow] = useState(Date.now());
  useEffect(() => { if (!game.deadline) return; const timer = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(timer); }, [game.deadline]);
  const s = game.state;
  if (!s) return <Txt>{t.loading}</Txt>;
  if (s.phase === 'finished') return <><Txt size={32}>{t.gameOver}</Txt><Txt>{s.used.length} {t.cardsPlayed}</Txt><Button label={t.playAgain} onPress={onReset ?? game.reset} /></>;
  const left = remaining(s);
  const question = s.revealed && s.deck.find((q) => q.id === s.revealed?.questionId);
  return <><Txt size={26}>{t.turnOf} {currentPlayer(s)?.name}</Txt><Txt>{left.length} {t.cardsLeft}</Txt>
    {game.deadline && <Txt>{now >= game.deadline ? t.timeUp : `${Math.ceil((game.deadline - now) / 1000)}s`}</Txt>}
    {question ? <><Reveal key={question.id} text={renderText(question, lang, s)} />{game.canAct ? <Button label={t.next} onPress={game.next} /> : <Txt>{t.waitingForNext}</Txt>}</> : <>
      <Txt>{game.canAct ? (s.ordered ? t.pickOrdered : t.pickCard) : t.waitingForTurn}</Txt>
      {game.canAct && <><View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 }}>{s.deck.map((q, i) => <Button key={q.id} label={`${t.card} ${i + 1}`} disabled={!left.some((x) => x.id === q.id) || (!!nextOrderedCard(s) && nextOrderedCard(s) !== q.id)} onPress={() => game.reveal(q.id)} />)}</View>{!s.ordered && <Button label={t.random} onPress={game.revealRandom} />}<Button label={t.pass} onPress={game.next} quiet /></>}
    </>}
    {!game.canAct && game.canSkip && <Button label={t.skipTurn} onPress={game.next} />}
    {!game.canAct && game.skipVote && <><Txt>{t.skipVotes}: {game.skipVote.count} / {game.skipVote.required}</Txt><Button label={game.skipVote.voted ? t.undoSkipVote : t.voteSkip} onPress={game.skipVote.toggle} />{game.skipVote.ready && <Button label={t.skipTurn} onPress={game.skipVote.advance} />}<Txt>{t.skipVoteHelp}</Txt></>}
    <Button label={t.endGame} quiet onPress={() => Alert.alert(t.endGame, t.confirmEnd, [{ text: t.endGame, onPress: game.end }, { text: t.pass, style: 'cancel' }])} />
  </>;
}
function Reveal({ text }: { text: string }) {
  const { reduceMotion } = useApp();
  const flip = useRef(new Animated.Value(reduceMotion ? 1 : 0)).current;
  useEffect(() => { if (reduceMotion) { flip.setValue(1); return; } Animated.timing(flip, { toValue: 1, duration: 350, useNativeDriver: true }).start(); }, [flip, reduceMotion]);
  return <Animated.View style={{ padding: 28, backgroundColor: '#F4CF58', borderRadius: 24, width: '100%', transform: [{ perspective: 800 }, { rotateY: flip.interpolate({ inputRange: [0, 1], outputRange: ['90deg', '0deg'] }) }] }}><Txt size={26} color="#1E2833">{text}</Txt></Animated.View>;
}
