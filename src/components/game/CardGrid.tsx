import { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, View } from 'react-native';
import Svg, { Polygon } from 'react-native-svg';
import type { Question } from '@shared/game/engine';
import { useApp } from '../../context';
import { Txt } from '../ui/Txt';

export function CardGrid({ deck, used, playable, nextOnly, disabled = false, onPick }: {
  deck: Question[]; used: string[]; playable: Set<string>; nextOnly?: string; disabled?: boolean; onPick: (id: string) => void;
}) {
  const { t, lang, reduceMotion } = useApp();
  const [picked, setPicked] = useState<string | null>(null);
  const lift = useRef(new Animated.Value(0)).current;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const pick = (id: string) => {
    if (picked) return;
    setPicked(id);
    if (reduceMotion) { onPick(id); return; }
    Animated.timing(lift, { toValue: -12, duration: 160, useNativeDriver: true }).start();
    timer.current = setTimeout(() => onPick(id), 160);
  };
  return (
    <View style={{ width: '100%', flexDirection: lang === 'ar' ? 'row-reverse' : 'row', flexWrap: 'wrap' }}>
      {deck.map((q, index) => {
        if (nextOnly && q.id !== nextOnly) return null;
        const isUsed = used.includes(q.id);
        const locked = disabled || isUsed || !playable.has(q.id) || !!picked;
        return (
          <View key={q.id} style={{ width: '25%', padding: 4 }}>
            <Animated.View style={{ transform: [{ translateY: picked === q.id ? lift : 0 }] }}>
              <Pressable accessibilityRole="button" accessibilityLabel={`${t.card} ${index + 1}`} accessibilityState={{ disabled: locked }}
                disabled={locked} onPress={() => pick(q.id)} style={{ aspectRatio: 0.72, minHeight: 64, alignItems: 'center', justifyContent: 'center', opacity: isUsed ? 0.3 : locked ? 0.5 : 1 }}>
                <Svg width="100%" height="100%" viewBox="0 0 100 140" preserveAspectRatio="none" style={{ position: 'absolute' }}>
                  <Polygon points="18,2 82,2 98,18 98,122 82,138 18,138 2,122 2,18" fill="#29333F" stroke="#47598E" strokeWidth="3" />
                  <Polygon points="24,10 76,10 90,24 90,116 76,130 24,130 10,116 10,24" fill="none" stroke="#627080" strokeWidth="1" />
                </Svg>
                {!isUsed && <Txt size={26} color="#F4CF58" ltr>{index + 1}</Txt>}
              </Pressable>
            </Animated.View>
          </View>
        );
      })}
    </View>
  );
}
