import { Page } from '@src/components/ui/Page';
import { Github, XLogo } from '@src/components/ui/BrandIcons';
import { getProviders, signIn } from 'next-auth/react';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { Button } from '@src/components/ui/Button';
import type { GetServerSidePropsContext } from 'next';
import { getServerAuthSession } from '@src/server/auth';
import { NextSeo } from '@src/components/Seo';
import { useI18n } from '@src/i18n';
import { sanitizeCallbackUrl } from '@src/lib/apiSecurity';

const providerIcon: Record<string, ReactNode> = {
  github: <Github className="w-6 h-6" />,
  twitter: <XLogo className="w-6 h-6" />,
};

// https://next-auth.js.org/configuration/pages#sign-in-page
const errorCodeMap: Record<string, string> = {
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
};

const SignIn = () => {
  const [providers, setProviders] =
    useState<Awaited<ReturnType<typeof getProviders>>>();
  const params = useSearchParams();
  const { t } = useI18n();

  // https://github.com/nextauthjs/next-auth/issues/9597#issuecomment-1909218577
  useEffect(() => {
    (async () => {
      const providerData = await getProviders();
      setProviders(providerData);
    })();
  }, []);

  async function handleSignInFromProvider(provider: string) {
    let callbackUrl = sanitizeCallbackUrl(params.get('callbackUrl'));
    if (callbackUrl.includes('?')) {
      callbackUrl += `&s=1&p=${encodeURIComponent(provider)}`;
    } else {
      callbackUrl += `?s=1&p=${encodeURIComponent(provider)}`;
    }
    await signIn(provider, {
      callbackUrl: callbackUrl,
    });
  }

  return (
    <Page className="mx-auto flex w-full max-w-md flex-1 items-center justify-center px-6 pb-12 pt-16">
      <NextSeo title={t.seo.signinTitle} noindex />
      <div className="flex w-full items-center justify-between gap-6 border-y border-[var(--strong)] py-8">
        <h1 className="font-sans text-3xl font-bold tracking-normal text-[var(--fg)]">
          {t.auth.signinHeading}
        </h1>
        <div className="flex flex-row gap-3">
          {Object.values(providers ?? {}).map((provider) => (
            <Button
              tooltip={t.auth.signInWith.replace('{provider}', provider.name)}
              key={provider.id}
              onClick={() => handleSignInFromProvider(provider.id)}
              className="cursor-pointer border border-[var(--line)] p-3 text-[var(--fg)] transition-colors hover:border-[var(--spot-text)] hover:text-[var(--spot-text)]"
            >
              {providerIcon[provider.id]}
            </Button>
          ))}
        </div>
      </div>
    </Page>
  );
};

// handle signed in state & error state on server
export async function getServerSideProps(context: GetServerSidePropsContext) {
  const session = await getServerAuthSession(context);
  // if there is a session, redirect to safe relative callbackUrl or root page
  if (session) {
    return {
      redirect: {
        destination: sanitizeCallbackUrl(context.query?.callbackUrl),
        permanent: false,
      },
    };
  }
  // if there is an error, redirect to 500 page with allowlisted error key
  if (context.query?.error) {
    const rawKey = Array.isArray(context.query.error)
      ? context.query.error[0]
      : context.query.error;
    const errorKey =
      rawKey && Object.prototype.hasOwnProperty.call(errorCodeMap, rawKey)
        ? rawKey
        : 'Callback';
    return {
      redirect: {
        destination: `/500?error=${encodeURIComponent(errorKey)}`,
        permanent: false,
      },
    };
  }
  return {
    props: {},
  };
}

export default SignIn;
