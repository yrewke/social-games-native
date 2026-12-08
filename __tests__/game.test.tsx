// Game screen details that must match the site (lead tester).
import { render, screen } from '@testing-library/react-native';
import { strings } from '@shared/i18n/strings';
import { PACKS } from '@shared/content/packs';
import type { GameController } from '@shared/game/controller';
import type { GameState } from '@shared/game/engine';
import { AppProvider } from '../src/ui';
import { Game } from '../src/game';

const ar = strings.ar;
const noop = () => {};
const players = [{ id: 'a', name: 'سارة', avatar: 'tiger' }, { id: 'b', name: 'خالد', avatar: 'dragon' }, { id: 'c', name: 'مريم', avatar: 'rabbit' }];
const state = (over: Partial<GameState> = {}): GameState => ({
  phase: 'choosing', players, order: ['a', 'b', 'c'], turn: 0, deck: PACKS[0].questions.slice(0, 12),
  ordered: false, used: [], revealed: null, revision: 1, ...over,
});
const ctl = (over: Partial<GameController> = {}): GameController => ({
  state: state(), pack: PACKS[0], canAct: true, start: noop, reveal: noop, revealRandom: noop, next: noop, end: noop, reset: noop, ...over,
});
const show = async (game: GameController) => render(<AppProvider><Game game={game} /></AppProvider>);

describe('game screen', () => {
  it('shows the turn timer as minutes and seconds, like the site', async () => {
    const clock = jest.spyOn(Date, 'now').mockReturnValue(1_000_000);
    try {
      await show(ctl({ deadline: 1_245_000 }));
      expect(await screen.findByText('4:05')).toBeTruthy();
    } finally { clock.mockRestore(); }
  });

  it('shows the current player picture', async () => {
    await show(ctl());
    expect(await screen.findByLabelText(/النمر|tiger/i)).toBeTruthy();
  });

  it('card faces show only the number; the accessible name keeps the word "card"', async () => {
    await show(ctl());
    const card = await screen.findByRole('button', { name: `${ar.card} 1` });
    expect(card).toHaveTextContent('1', { exact: true });
  });

  it('hides the skip vote from the player whose turn it is', async () => {
    await show(ctl({ skipVote: { count: 1, required: 2, voted: false, ready: false, toggle: noop, advance: noop } }));
    await screen.findByRole('button', { name: `${ar.card} 1` });
    expect(screen.queryByRole('button', { name: ar.voteSkip })).toBeNull();
  });

  it('shows the vote count to the other players', async () => {
    await show(ctl({ canAct: false, skipVote: { count: 1, required: 2, voted: true, ready: false, toggle: noop, advance: noop } }));
    expect(await screen.findByText(/1 \/ 2/)).toBeTruthy();
    expect(screen.getByRole('button', { name: ar.undoSkipVote })).toBeTruthy();
  });
});
