import { Image, View } from 'react-native';
import { avatarLabel } from '@shared/lib/avatars';
import { useApp } from '../../context';
import { Txt } from './Txt';

const avatars: Record<string, number> = {
  rat: require('../../../../public/avatars/rat.webp'), ox: require('../../../../public/avatars/ox.webp'),
  tiger: require('../../../../public/avatars/tiger.webp'), rabbit: require('../../../../public/avatars/rabbit.webp'),
  dragon: require('../../../../public/avatars/dragon.webp'), snake: require('../../../../public/avatars/snake.webp'),
  horse: require('../../../../public/avatars/horse.webp'), goat: require('../../../../public/avatars/goat.webp'),
  monkey: require('../../../../public/avatars/monkey.webp'), rooster: require('../../../../public/avatars/rooster.webp'),
  dog: require('../../../../public/avatars/dog.webp'), pig: require('../../../../public/avatars/pig.webp'),
};
export function Avatar({ avatar, name, size = 40 }: { avatar?: string; name: string; size?: number }) {
  const { lang } = useApp();
  const source = avatar && (avatars[avatar] ?? (avatar.startsWith('https://') ? { uri: avatar } : undefined));
  if (!source) return <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: '#A7B3BE', alignItems: 'center', justifyContent: 'center' }}><Txt color="#101319">{name.trim().charAt(0) || '?'}</Txt></View>;
  return <Image source={source} accessibilityLabel={avatarLabel(avatar!, lang)} style={{ width: size, height: size, borderRadius: size / 2 }} />;
}
