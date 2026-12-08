// Native Firebase setup: same project as the site, persistent guest identity.
import { auth, db, ensureUser, signOutToGuest } from '../src/services/firebase';

describe('native firebase', () => {
  it('uses the same Firebase project as the site', () => {
    expect(auth.app.options.projectId).toBe('q-games-9f8a2');
    expect(db.app.options.projectId).toBe('q-games-9f8a2');
  });

  it('exposes the same helpers the shared hooks expect', () => {
    expect(typeof ensureUser).toBe('function');
    expect(typeof signOutToGuest).toBe('function');
  });
});
