import { getRandomValues } from 'expo-crypto';

if (!globalThis.crypto?.getRandomValues) {
  Object.defineProperty(globalThis, 'crypto', { value: { getRandomValues }, configurable: true });
}
