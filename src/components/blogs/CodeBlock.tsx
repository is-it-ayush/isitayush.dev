import { Check, Copy, WrapText } from 'lucide-react';
import { useRef, useState, type ComponentPropsWithoutRef } from 'react';

type CodeBlockProps = ComponentPropsWithoutRef<'pre'> & {
  'data-language'?: string;
};

export function CodeBlock({
  children,
  className,
  'data-language': dataLanguage,
  ...rest
}: CodeBlockProps) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  const [wrapped, setWrapped] = useState(false);

  const lang = (dataLanguage ?? 'code').toLowerCase();

  const handleCopy = async () => {
    const text = preRef.current?.textContent ?? '';
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="not-prose my-6 w-full border border-[var(--line)] bg-[var(--code-bg)]">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] px-3.5 py-1.5 font-mono text-[11px] text-[var(--muted)]">
        <span className="tracking-[0.04em]">{lang}</span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setWrapped((prev) => !prev)}
            aria-pressed={wrapped}
            className={`inline-flex cursor-pointer items-center gap-1 transition-colors hover:text-[var(--fg)] ${
              wrapped ? 'text-[var(--spot-text)]' : ''
            }`}
          >
            <WrapText size={12} aria-hidden="true" />
            <span>{wrapped ? 'scroll' : 'wrap'}</span>
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex cursor-pointer items-center gap-1 transition-colors hover:text-[var(--fg)]"
          >
            {copied ? (
              <>
                <Check
                  size={12}
                  className="text-[var(--spot-text)]"
                  aria-hidden="true"
                />
                <span className="text-[var(--spot-text)]">copied</span>
              </>
            ) : (
              <>
                <Copy size={12} aria-hidden="true" />
                <span>copy</span>
              </>
            )}
          </button>
        </div>
      </div>
      <pre
        ref={preRef}
        {...rest}
        data-language={dataLanguage}
        className={`code-scroll m-0 border-0 bg-transparent px-4 py-3.5 font-mono text-[13px] leading-6 ${
          wrapped
            ? 'overflow-x-hidden whitespace-pre-wrap break-words'
            : 'overflow-x-auto whitespace-pre'
        } ${className ?? ''}`}
      >
        {children}
      </pre>
    </div>
  );
}
