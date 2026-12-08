import { router } from 'expo-router';
import { AppShell } from '../components/app/AppShell';
import { CreateRoom } from '../components/room/CreateRoom';
export default function Create() {
  return (
    <AppShell>
      <CreateRoom uid="" onCreated={(id) => router.replace({ pathname: '/room/[id]', params: { id } })} />
    </AppShell>
  );
}
