import { router } from 'expo-router';
import { useApp } from '../context';
import { AppShell } from '../components/app/AppShell';
import { StatusMessage } from '../components/ui/StatusMessage';
export default function NotFound() {
  const { t } = useApp();
  return <AppShell><StatusMessage action={{ label: t.newRoom, onClick: () => router.replace('/create') }}>{t.roomNotFound}</StatusMessage></AppShell>;
}
