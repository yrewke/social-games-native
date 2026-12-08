import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import { useApp } from '../../context';
import { Txt } from '../ui/Txt';
export function PromptCard({ text }: { text: string; number?: number }) {
  const { reduceMotion } = useApp();
  const flip = useRef(new Animated.Value(reduceMotion ? 1 : 0)).current;
  useEffect(() => {
    if (reduceMotion) { flip.setValue(1); return; }
    Animated.timing(flip, { toValue: 1, duration: 350, useNativeDriver: true }).start();
  }, [flip, reduceMotion]);
  return (
    <Animated.View style={{ padding: 28, backgroundColor: '#FFE887', borderRadius: 24, width: '100%', transform: [{ perspective: 800 }, { rotateY: flip.interpolate({ inputRange: [0, 1], outputRange: ['90deg', '0deg'] }) }] }}>
      <Txt size={26} color="#1E2833">{text}</Txt>
    </Animated.View>
  );
}
