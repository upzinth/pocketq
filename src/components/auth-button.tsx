'use client';

import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

type AuthButtonProps = {
  mode: 'login' | 'logout';
};

export function AuthButton({ mode }: AuthButtonProps) {
  const router = useRouter();

  const handleClick = async () => {
    const supabase = createClient();

    if (mode === 'logout') {
      await supabase.auth.signOut();
      router.refresh();
      router.push('/');
      return;
    }

    router.push('/login');
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={
        mode === 'logout'
          ? 'rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:border-white hover:bg-white/5'
          : 'rounded-full bg-brand px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-white'
      }
    >
      {mode === 'logout' ? 'Logout' : 'Login'}
    </button>
  );
}
