import { Pressable, View } from 'react-native';
import { PACKS } from '@shared/content/packs';
import { useApp } from '../../context';
import { Txt } from '../ui/Txt';
export function PackPicker({ value, onChange }: { value: string; onChange: (packId: string) => void }) {
  const { t, lang, dark } = useApp();
  return (
    <View style={{ width: '100%', gap: 10 }}>
      <Txt size={24}>{t.pickPack}</Txt>
      {PACKS.map((pack) => (
        <Pressable key={pack.id} accessibilityRole="radio" accessibilityState={{ checked: value === pack.id }} onPress={() => onChange(pack.id)}
          style={{ borderWidth: 2, borderColor: value === pack.id ? '#2BAA88' : dark ? '#47515E' : '#C2CAD2', borderRadius: 16, padding: 16, gap: 4, backgroundColor: dark ? '#1B2029' : '#FFFFFF' }}>
          <Txt size={20}>{value === pack.id ? '✓ ' : ''}{pack.title[lang]}</Txt>
          <Txt size={14}>{pack.mode === 'ordered' ? t.packOrdered : t.packShuffle} · {pack.questions.length}</Txt>
          {pack.description && <Txt size={15}>{pack.description[lang]}</Txt>}
        </Pressable>
      ))}
    </View>
  );
}
