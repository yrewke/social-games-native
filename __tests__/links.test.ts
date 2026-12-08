import { roomIdFromUrl } from '../src/links';
test('accepts room invites only from the app scheme or the site', () => {
  expect(roomIdFromUrl('https://social-games.pages.dev/room/#abc234')).toBe('abc234');
  expect(roomIdFromUrl('socialgames://room/#abc234')).toBe('abc234');
  expect(roomIdFromUrl('https://other.example/room/#abc234')).toBeNull();
  expect(roomIdFromUrl('https://social-games.pages.dev/room/#../abc')).toBeNull();
});
