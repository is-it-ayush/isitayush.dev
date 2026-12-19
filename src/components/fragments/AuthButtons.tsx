import { LogIn, LogOut } from 'lucide-react';
import { useToast } from '@src/lib/useToast';
import { signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { Button } from '@src/components/ui/Button';
import { useI18n } from '@src/i18n';

interface AuthButtonsProps {
  variant?: 'rail' | 'text';
  onAction?: () => void;
}

export const AuthButtons = ({
  variant = 'rail',
  onAction,
}: AuthButtonsProps) => {
  const session = useSession();
  const router = useRouter();
  const { toast } = useToast();
  const { t } = useI18n();

  const btnClass =
    variant === 'rail'
      ? 'flex h-7 w-7 cursor-pointer items-center justify-center border border-transparent text-[var(--muted)] transition-colors hover:border-[var(--line)] hover:text-[var(--fg)]'
      : 'cursor-pointer border-b border-transparent pb-0.5 font-sans text-xs tracking-normal text-[var(--muted)] transition-colors hover:border-[var(--spot-text)] hover:text-[var(--fg)]';

  if (session.status !== 'unauthenticated') {
    return (
      <Button
        tooltip={t.auth.signOut}
        className={btnClass}
        onClick={() => {
          onAction?.();
          (async () => {
            await signOut({ redirect: false });
            toast({
              title: t.auth.signOutSuccessTitle,
              description: t.auth.signOutSuccessDesc,
            });
          })();
        }}
      >
        {variant === 'rail' ? (
          <LogOut size={14} aria-hidden="true" />
        ) : (
          <span>{t.auth.signOut}</span>
        )}
      </Button>
    );
  }

  return (
    <Button
      tooltip={t.auth.signIn}
      className={btnClass}
      onClick={() => {
        onAction?.();
        router.push(
          `/auth/signin?callbackUrl=${encodeURIComponent(router.asPath)}`,
        );
      }}
    >
      {variant === 'rail' ? (
        <LogIn size={14} aria-hidden="true" />
      ) : (
        <span>{t.auth.signIn}</span>
      )}
    </Button>
  );
};
