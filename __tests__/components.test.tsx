import { fireEvent, render, screen } from '@testing-library/react-native';
import { PACKS } from '@shared/content/packs';
import { strings } from '@shared/i18n/strings';
import { AppProvider } from '../src/context';
import { PackPicker } from '../src/components/game/PackPicker';
import { TurnTimer } from '../src/components/game/TurnTimer';

it('lets a player choose a different shared pack', async () => {
  const change = jest.fn();
  await render(<AppProvider><PackPicker value={PACKS[0].id} onChange={change} /></AppProvider>);
  await fireEvent.press(screen.getByRole('radio', { name: new RegExp(PACKS[1].title.ar) }));
  expect(change).toHaveBeenCalledWith(PACKS[1].id);
});

it('announces when the turn has expired', async () => {
  await render(<AppProvider><TurnTimer deadline={Date.now() - 1000} /></AppProvider>);
  expect(screen.getByText(strings.ar.timeUp)).toBeTruthy();
});
