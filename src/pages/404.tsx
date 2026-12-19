import { Button } from '@src/components/ui/Button';
import { NextSeo } from '@src/components/Seo';
import { useI18n } from '@src/i18n';
import { useRouter } from 'next/router';

export const Error = () => {
  const router = useRouter();
  const { t } = useI18n();
  return (
    <div className="flex flex-col items-center justify-center h-screen w-screen text-center gap-4 max-w-lg">
      <NextSeo title={t.seo.notFoundTitle} noindex />
      <span className="text-4xl font-medium text-red-800 dark:text-red-100">
        {t.errors.notFoundHeading}
      </span>
      <span className="text-sm font-light">{t.errors.notFoundBody}</span>
      <Button
        tooltip={t.errors.goHome}
        onClick={() => {
          router.push('/');
        }}
        className="text-sm font-light underline"
      >
        {t.errors.goHome}
      </Button>
    </div>
  );
};

export default Error;
