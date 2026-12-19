import { Button } from '@src/components/ui/Button';
import { NextSeo } from '@src/components/Seo';
import { useI18n } from '@src/i18n';
import { useRouter } from 'next/router';

export const Error = () => {
  const router = useRouter();
  const { t } = useI18n();
  return (
    <main
      id="main-content"
      className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center gap-4 px-6 pb-16 pt-20 text-center"
    >
      <NextSeo title={t.seo.notFoundTitle} noindex />
      <h1 className="font-sans text-3xl font-bold tracking-normal text-[var(--spot-text)]">
        {t.errors.notFoundHeading}
      </h1>
      <p className="font-sans text-sm tracking-normal text-[var(--muted)]">
        {t.errors.notFoundBody}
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
