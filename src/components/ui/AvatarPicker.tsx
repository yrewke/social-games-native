import { Pressable, View } from 'react-native';
import { ZODIAC } from '@shared/lib/avatars';
import { useApp } from '../../context';
import { Avatar } from './Avatar';
import { Txt } from './Txt';
export function AvatarPicker({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  const { t, lang } = useApp();
  return (
    <View style={{ alignItems: 'center', gap: 8 }}>
      <Txt size={24}>{t.pickAvatar}</Txt>
      <View style={{ flexDirection: lang === 'ar' ? 'row-reverse' : 'row', flexWrap: 'wrap', justifyContent: 'center', maxWidth: 400 }}>
        {ZODIAC.map((z) => (
          <Pressable accessibilityRole="button" accessibilityLabel={z[lang]} accessibilityState={{ selected: value === z.id }} key={z.id}
            onPress={() => onChange(z.id)} style={{ padding: 4, borderWidth: 3, borderColor: value === z.id ? '#2BAA88' : 'transparent', borderRadius: 40, minWidth: 60, minHeight: 60 }}>
            <Avatar avatar={z.id} name={z[lang]} size={46} />
            {value === z.id && <View accessibilityElementsHidden importantForAccessibility="no" style={{ position: 'absolute', bottom: 0, right: 0, backgroundColor: '#2BAA88', borderRadius: 10, width: 20, height: 20, alignItems: 'center', justifyContent: 'center' }}><Txt size={12} color="#101319">✓</Txt></View>}
          </Pressable>
        ))}
      </View>
    </View>
  );
}
