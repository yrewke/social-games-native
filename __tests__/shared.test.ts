// The app must run the site's own game rules, packs and strings, not copies.
import { buildDeck, newGame, reduce, remaining } from '@shared/game/engine';
import { PACKS, getPack } from '@shared/content/packs';
import { strings } from '@shared/i18n/strings';
import { ZODIAC } from '@shared/lib/avatars';

describe('shared code from the Astro site', () => {
  it('runs the shared engine', () => {
    const players = [{ id: 'a', name: 'A' }, { id: 'b', name: 'B' }];
    const s = reduce(newGame(players, buildDeck(PACKS[0], 1), PACKS[0].mode === 'ordered'), { type: 'start', seed: 1 });
    expect(s.phase).toBe('choosing');
    expect(remaining(s).length).toBeGreaterThan(0);
  });

  it('loads every pack and the twelve zodiac avatars', () => {
    expect(PACKS.length).toBeGreaterThanOrEqual(2);
    for (const p of PACKS) expect(getPack(p.id).questions.length).toBeGreaterThan(0);
    expect(ZODIAC).toHaveLength(12);
  });

  it('has every string in both languages', () => {
    expect(Object.keys(strings.ar).sort()).toEqual(Object.keys(strings.en).sort());
    for (const lang of ['ar', 'en'] as const) for (const [k, v] of Object.entries(strings[lang])) expect([k, v.trim().length > 0]).toEqual([k, true]);
  });

  it('does not copy shared modules into the app', () => {
    const fs = require('fs');
    const path = require('path');
    const files: string[] = [];
    const walk = (d: string) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : files.push(f); } };
    walk(path.join(__dirname, '..', 'src'));
    for (const name of ['engine.ts', 'controller.ts', 'strings.ts', 'rooms.ts', 'useLocalGame.ts', 'useRoomGame.ts', 'friends-starter.json']) expect(files).not.toContain(name);
  });
});
