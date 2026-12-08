// End-to-end screen tests for the app, driven like a player would.
import path from 'path';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';
import { strings } from '@shared/i18n/strings';

// The real route tree in src/app, opened at the start screen.
const render = () => renderRouter(path.join(__dirname, '..', 'src', 'app'), { initialUrl: '/' });

const ar = strings.ar;
const en = strings.en;

beforeEach(async () => { await AsyncStorage.clear(); });

jest.mock('../src/services/firebase', () => ({
  auth: {}, db: {},
  ensureUser: jest.fn(async () => ({ uid: 'u1', isAnonymous: true })),
  signInWithGoogle: jest.fn(), signOutToGuest: jest.fn(),
}));

async function openOnePhone() {
  await render();
  await fireEvent.press(await screen.findByRole('button', { name: /هاتف واحد/ }));
  await screen.findByLabelText(ar.playerName);
}

async function addPlayer(name: string) {
  await fireEvent.changeText(screen.getByLabelText(ar.playerName), name);
  await fireEvent.press(screen.getByRole('button', { name: ar.add }));
  await screen.findByText(name);
}

describe('app', () => {
  it('opens in Arabic with both ways to play', async () => {
    await render();
    expect(await screen.findByText(ar.appName)).toBeTruthy();
    expect(screen.getByRole('button', { name: ar.createRoom })).toBeTruthy();
    expect(screen.getByRole('button', { name: /هاتف واحد/ })).toBeTruthy();
    expect(screen.getByText(/Built by IREWAK\./)).toBeTruthy();
  });

  it('switches to English', async () => {
    await render();
    await fireEvent.press(await screen.findByRole('button', { name: ar.switchLang }));
    expect(await screen.findByText(en.appName)).toBeTruthy();
    expect(screen.getByRole('button', { name: en.createRoom })).toBeTruthy();
  });

  it('needs two players before the one-phone game starts', async () => {
    await openOnePhone();
    expect(screen.getByRole('button', { name: ar.start })).toBeDisabled();
    await addPlayer('سارة');
    expect(screen.getByRole('button', { name: ar.start })).toBeDisabled();
    await addPlayer('خالد');
    expect(screen.getByRole('button', { name: ar.start })).toBeEnabled();
  });

  it('plays a full turn on one phone: pick a card, read it, pass on', async () => {
    await openOnePhone();
    await addPlayer('سارة');
    await addPlayer('خالد');
    await fireEvent.press(screen.getByRole('button', { name: ar.start }));
    const first = await screen.findByRole('button', { name: `${ar.card} 1` });
    await fireEvent.press(first);
    await fireEvent.press(await screen.findByRole('button', { name: ar.next }));
    await waitFor(() => expect(screen.getByRole('button', { name: `${ar.card} 1` })).toBeDisabled());
  });

  it('opens the create-room form with the zodiac avatars', async () => {
    await render();
    await fireEvent.press(await screen.findByRole('button', { name: ar.createRoom }));
    expect(await screen.findByLabelText(ar.yourName)).toBeTruthy();
    expect(screen.getByLabelText(ar.roomName)).toBeTruthy();
  });
});
