import type { ComponentPropsWithoutRef } from 'react';

export const Page = ({
  children,
  ...rest
}: ComponentPropsWithoutRef<'main'>) => {
  return (
    <main id="main-content" {...rest}>
      {children}
    </main>
  );
};
