import { TextInput, View, type TextInputProps } from 'react-native';
import { useApp } from '../../context';
import { Txt } from './Txt';
export function TextField({ label, ...props }: TextInputProps & { label: string }) {
  const { lang, dark } = useApp();
  return (
    <View style={{ width: '100%', gap: 4 }}>
      <Txt>{label}</Txt>
      <TextInput {...props} accessibilityLabel={label} placeholder={label} placeholderTextColor={dark ? '#A7B3BE' : '#5F6B78'}
        style={{ minHeight: 48, borderWidth: 1, borderColor: dark ? '#A7B3BE' : '#5F6B78', borderRadius: 10, paddingHorizontal: 14, color: dark ? '#E8EDF2' : '#1E2833', fontFamily: 'Rounded', fontSize: 17, textAlign: lang === 'ar' ? 'right' : 'left', writingDirection: lang === 'ar' ? 'rtl' : 'ltr' }} />
    </View>
  );
}
