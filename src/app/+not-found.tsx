import { router } from 'expo-router';
import { Button, Page, Txt, useApp } from '../ui';
export default function NotFound() { const { t } = useApp(); return <Page><Txt>{t.roomNotFound}</Txt><Button label={t.newRoom} onPress={() => router.replace('/create')} /></Page>; }
