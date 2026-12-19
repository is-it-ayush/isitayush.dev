import { useToast } from '@src/lib/useToast';
import { signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { Button } from '@src/components/ui/Button';
import { useI18n } from '@src/i18n';

export const AuthButtons = () => {
  const session = useSession();
  const router = useRouter();
  const { toast } = useToast();
  const { t } = useI18n();
  return (
    <>
      {session.status !== 'unauthenticated' ? (
        <Button
          tooltip={t.auth.signOut}
          onClick={() => {
            (async () => {
              await signOut({ redirect: false });
              toast({
                title: t.auth.signOutSuccessTitle,
                description: t.auth.signOutSuccessDesc,
              });
            })();
          }}
        >
          <span className="text-sm font-light">{t.auth.signOut}</span>
        </Button>
      ) : (
        <Button
          tooltip={t.auth.signIn}
          onClick={() => {
            router.push(
              `/auth/signin?callbackUrl=${encodeURIComponent(router.asPath)}`,
            );
          }}
        >
          <span className="text-sm font-light">{t.auth.signIn}</span>
        </Button>
      )}
    </>
  );
};
