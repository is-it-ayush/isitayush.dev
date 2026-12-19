import { ExternalLink, X } from 'lucide-react';
import type { ImageProps } from 'next/image';
import NextImage from 'next/image';
import React, { useEffect } from 'react';

export const Image = ({ src, alt, width, height, ...rest }: ImageProps) => {
  const [magnify, setMagnify] = React.useState(false);

  useEffect(() => {
    if (!magnify) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMagnify(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [magnify]);

  const originalHref = typeof src === 'string' ? src : undefined;

  return (
    <figure className="not-prose my-6 flex w-full flex-col">
      <button
        type="button"
        onClick={() => setMagnify(true)}
        className="group relative block w-full cursor-zoom-in overflow-hidden border border-[var(--line)] bg-[var(--bg)] p-0 text-left transition-colors hover:border-[var(--strong)]"
      >
        <NextImage
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="block h-auto w-full object-contain"
          {...rest}
        />
      </button>
      {alt && alt.length > 0 && (
        <figcaption className="mt-2 text-center font-sans text-xs tracking-normal text-[var(--muted)]">
          {alt}
        </figcaption>
      )}
      {magnify && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt || 'Expanded image'}
          onClick={() => setMagnify(false)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            className="absolute right-4 top-4 flex items-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            {originalHref && (
              <a
                href={originalHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-white/25 bg-black/70 px-2.5 py-1.5 font-mono text-[11px] text-[#f4f4f1] transition-colors hover:border-white"
              >
                <span>open original</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              aria-label="Close image preview"
              onClick={() => setMagnify(false)}
              className="flex h-8 w-8 cursor-pointer items-center justify-center border border-white/25 bg-black/70 text-[#f4f4f1] transition-colors hover:border-white"
            >
              <X size={15} aria-hidden="true" />
            </button>
          </div>
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[85vh] max-w-[92vw] flex-col items-center gap-3"
          >
            <NextImage
              src={src}
              alt={alt}
              width={width}
              height={height}
              className="max-h-[78vh] w-auto max-w-[92vw] border border-white/15 object-contain"
              {...rest}
            />
            {alt && alt.length > 0 && (
              <span className="max-w-lg text-center font-sans text-xs tracking-normal text-[#f4f4f1]/90">
                {alt}
              </span>
            )}
          </div>
        </div>
      )}
    </figure>
  );
};
