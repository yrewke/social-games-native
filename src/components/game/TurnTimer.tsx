import { useEffect, useState } from 'react';
import { useApp } from '../../context';
import { Txt } from '../ui/Txt';
export function TurnTimer({ deadline }: { deadline: number }) {
  const { t } = useApp();
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);
  const left = Math.max(0, Math.ceil((deadline - now) / 1000));
  return <>{left === 0 ? <Txt>{t.timeUp}</Txt> : <Txt ltr>{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</Txt>}</>;
}
