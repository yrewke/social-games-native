import { router } from 'expo-router';
import { Button, Page, Txt, useApp } from '../ui';

export default function Home() {
  const { t, toggle } = useApp();
  return <Page>
    <Button label={t.switchLang} onPress={toggle} quiet />
    <Txt size={42}>{t.appName}</Txt><Txt>{t.landingLead}</Txt>
    <Txt size={26}>{t.together}</Txt><Txt>{t.localHelp}</Txt>
    <Button label={t.onePhone} onPress={() => router.push('/local')} />
    <Txt size={26}>{t.apart}</Txt><Txt>{t.onlineHelp}</Txt>
    <Button label={t.createRoom} onPress={() => router.push('/create')} />
  </Page>;
}
