import { Button } from '@src/components/ui/Button';
import { NextSeo } from '@src/components/Seo';
import { useI18n } from '@src/i18n';
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/router';

// https://next-auth.js.org/configuration/pages#error-page
const errorCodeMap: Record<string, string> = {
  Configuration: 'There was an error in the configuration.',
  AccessDenied: 'Access was denied.',
  Verification: 'There was an error verifying the request.',
  OAuthSignin: 'There was an error signing in with OAuth provider.',
  OAuthCallback: 'There was an error in handling the OAuth callback.',
  OAuthCreateAccount:
    'There was an error creating an account with OAuth provider.',
  EmailCreateAccount: 'There was an error creating an account with email.',
  Callback: 'There was an error in handling the callback.',
  OAuthAccountNotLinked: 'There was an error in linking the OAuth account.',
  EmailSignin: 'There was an error signing in with email.',
  CredentialsSignin: 'There was an error signing in with credentials.',
  SessionRequired: 'A session is required to access this page.',
  PostNotFound:
    'It seems like there was an error while getting the post entry.',
};

export const Error = () => {
  const params = useSearchParams();
  const router = useRouter();
  const { t } = useI18n();

  function processError(): string {
    const error = params.get('error');
    if (error && Object.prototype.hasOwnProperty.call(errorCodeMap, error)) {
      return errorCodeMap[error];
    }
    return t.errors.serverErrorBody;
  }

  return (
    <main
      id="main-content"
      className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center gap-4 px-6 pb-16 pt-20 text-center"
    >
      <NextSeo title={t.seo.errorTitle} noindex />
      <h1 className="font-sans text-3xl font-bold tracking-normal text-[var(--spot-text)]">
        {t.errors.serverErrorHeading}
      </h1>
      <p className="font-sans text-sm tracking-normal text-[var(--muted)]">
        {processError()}
      </p>
      <Button
        tooltip={t.errors.goHome}
        onClick={() => {
          router.push('/');
        }}
        className="cursor-pointer border-b border-[var(--line)] pb-0.5 font-sans text-xs tracking-normal text-[var(--fg)] transition-colors hover:border-[var(--spot-text)] hover:text-[var(--spot-text)]"
      >
        {t.errors.goHome}
      </Button>
    </main>
  );
};

export default Error;
