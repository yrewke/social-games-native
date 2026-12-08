import { Alert, useWindowDimensions, View } from 'react-native';
import type { GameController } from '@shared/game/controller';
import { currentPlayer, nextOrderedCard, remaining, renderText } from '@shared/game/engine';
import { useApp } from '../../context';
import { StoneButton } from '../ui/StoneButton';
import { QuietButton } from '../ui/QuietButton';
import { Txt } from '../ui/Txt';
import { CardGrid } from './CardGrid';
import { GameOver } from './GameOver';
import { PlayerSetup } from './PlayerSetup';
import { PromptCard } from './PromptCard';
import { TurnHeader } from './TurnHeader';
import { TurnTimer } from './TurnTimer';

export function GameScreen({ game, onReset }: { game: GameController; onReset?: () => void }) {
  const { t, lang } = useApp();
  const { width } = useWindowDimensions();
  const state = game.state;
  if (!state) return <PlayerSetup onStart={game.start} />;
  if (state.phase === 'finished') return <GameOver cardsPlayed={state.used.length} onPlayAgain={onReset ?? game.reset} />;
  const left = remaining(state);
  const player = currentPlayer(state);
  const question = state.revealed && state.deck.find((q) => q.id === state.revealed?.questionId);
  const wide = width >= 768;
  return (
    <View style={{ width: '100%', flexDirection: wide ? (lang === 'ar' ? 'row-reverse' : 'row') : 'column', alignItems: 'flex-start', gap: 24 }}>
      <View style={{ width: wide ? '28%' : '100%', alignItems: 'center', gap: 10 }}>
        <TurnHeader playerName={player?.name ?? ''} avatar={player?.avatar} cardsLeft={left.length} />
        {!!game.deadline && <TurnTimer deadline={game.deadline} />}
        <Txt size={15}>{game.pack.title[lang]}</Txt>
      </View>
      <View style={{ flex: wide ? 1 : undefined, width: wide ? undefined : '100%', alignItems: 'center', gap: 12 }}>
        {question ? <>
          <PromptCard key={question.id} text={renderText(question, lang, state)} number={state.deck.indexOf(question) + 1} />
          {game.canAct ? <StoneButton tone="attention" onClick={game.next}>{t.next}</StoneButton> : <Txt>{t.waitingForNext}</Txt>}
        </> : <>
          <Txt>{game.canAct ? (state.ordered ? t.pickOrdered : t.pickCard) : t.waitingForTurn}</Txt>
          {game.canAct && <>
            <CardGrid deck={state.deck} used={state.used} playable={new Set(left.map((q) => q.id))} nextOnly={nextOrderedCard(state)} onPick={game.reveal} />
            {!state.ordered && <StoneButton tone="attention" onClick={game.revealRandom}>{t.random}</StoneButton>}
            <QuietButton onClick={game.next}>{t.pass}</QuietButton>
          </>}
        </>}
        {!game.canAct && game.canSkip && <StoneButton tone="attention" onClick={game.next}>{t.skipTurn}</StoneButton>}
        {!game.canAct && game.skipVote && <>
          <Txt ltr>{t.skipVotes}: {game.skipVote.count} / {game.skipVote.required}</Txt>
          <QuietButton onClick={game.skipVote.toggle}>{game.skipVote.voted ? t.undoSkipVote : t.voteSkip}</QuietButton>
          {game.skipVote.ready && <StoneButton tone="attention" onClick={game.skipVote.advance}>{t.skipTurn}</StoneButton>}
          <Txt size={15}>{t.skipVoteHelp}</Txt>
        </>}
        <QuietButton onClick={() => Alert.alert(t.endGame, t.confirmEnd, [
          { text: t.cancel, style: 'cancel' }, { text: t.endGame, onPress: game.end },
        ])}>{t.endGame}</QuietButton>
      </View>
    </View>
  );
}
