import { useEffect, useRef, useState } from 'react';

export const SplitParagraphIntoLines = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [lines, setLines] = useState<string[]>([]);

  // Create canvas and context for measuring text.
  function createCanvas(): {
    canvas: HTMLCanvasElement;
    ctx: CanvasRenderingContext2D;
  } {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error(
        'Canvas context is null. Is canvas supported in this environment?',
      );
    }
    ctx.font = '16px var(--font-poppins)';
    return { canvas, ctx };
  }

  useEffect(() => {
    if (!containerRef.current) return;
    const { ctx } = createCanvas();
    const container = containerRef.current;
    const containerWidth = container.clientWidth / 2; // the hack; dividing by 2 splits the text approximately closer to the orignal browser render. (assumption 1)
    const text = container.textContent ?? '';
    const words = text
      .trim()
      .split(' ')
      .map((word) => word.trim());
    const wordLengths = words.map((word) => {
      const metrics = ctx.measureText(word);
      const width =
        Math.abs(metrics.actualBoundingBoxLeft) +
        Math.abs(metrics.actualBoundingBoxRight);
      return width;
    });
    const getCharacterLength = (char: string) => {
      const metric = ctx.measureText(char);
      return (
        Math.abs(metric.actualBoundingBoxLeft) +
        Math.abs(metric.actualBoundingBoxRight)
      );
    };
    const whitespaceApproximation = getCharacterLength('s'); // s is approximately the width of a whitespace; i eyed it. (assumption 2)
    const lines: string[] = [];
    let currentLine = '';
    let currentLength = 0;
    for (let i = 0; i <= words.length; i++) {
      const word = words[i];
      const wordLength = wordLengths[i] ?? 0;
      const newLength = currentLength + wordLength;
      if (i === words.length) {
        lines.push(currentLine);
        break;
      }
      if (newLength < containerWidth) {
        currentLine += word + ' ';
        currentLength += wordLength + whitespaceApproximation;
      } else {
        lines.push(currentLine);
        currentLine = word + ' ';
        currentLength = wordLength + whitespaceApproximation;
      }
    }
    setLines(lines);
  }, []);

  return (
    <div className="not-prose my-6 flex h-fit w-full flex-col gap-5 border border-[var(--line)] bg-[var(--code-bg)] p-5">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-xs text-[var(--muted)]">
          original text.
        </span>
        <div
          ref={containerRef}
          className="flex max-w-lg border border-[var(--line)] bg-[var(--bg)] p-4 font-sans text-sm leading-relaxed text-[var(--fg)]"
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
          consectetur, ligula ut tincidunt posuere, arcu libero lacinia nunc,
          non tincidunt libero justo euismod nunc. Nulla facilisi. Sed auctor,
          nunc eget aliquam elementum, ligula libero tincidunt libero, quis
          laoreet libero nunc in libero.
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="font-mono text-xs text-[var(--muted)]">
          after line split (animated).
        </span>
        <div className="flex w-fit max-w-lg flex-col border border-[var(--line)] bg-[var(--bg)] p-4 font-sans text-sm leading-relaxed text-[var(--fg)]">
          {lines.map((line, index) => (
            <span key={index} className="transition-opacity duration-300">
              {line}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
