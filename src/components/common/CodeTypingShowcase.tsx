import { useEffect, useMemo, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { CODING_SNIPPET_LINES } from '../../data/skills';

interface FlattenedChar {
  lineIdx: number;
  char: string;
  color: string;
}

export function CodeTypingShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  const flatChars = useMemo<FlattenedChar[]>(() => {
    const chars: FlattenedChar[] = [];
    CODING_SNIPPET_LINES.forEach((line, lineIdx) => {
      if (line.length === 0) {
        chars.push({ lineIdx, char: '', color: '#94A3B8' });
        return;
      }
      line.forEach((token) => {
        for (const char of token.text) {
          chars.push({ lineIdx, char, color: token.color });
        }
      });
    });
    return chars;
  }, []);

  const [typedCount, setTypedCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setTypedCount(flatChars.length);
      return;
    }

    let timer: number;
    if (typedCount < flatChars.length) {
      timer = window.setTimeout(() => {
        setTypedCount((prev) => Math.min(prev + 2, flatChars.length));
      }, 26);
    } else {
      // Brief pause when finished, then loop cleanly
      timer = window.setTimeout(() => {
        setTypedCount(0);
      }, 3600);
    }

    return () => window.clearTimeout(timer);
  }, [isInView, typedCount, flatChars.length]);

  const renderedLines = useMemo(() => {
    const visible = flatChars.slice(0, typedCount);
    const lines: FlattenedChar[][] = Array.from(
      { length: CODING_SNIPPET_LINES.length },
      () => []
    );
    visible.forEach((item) => {
      lines[item.lineIdx]?.push(item);
    });
    return lines;
  }, [flatChars, typedCount]);

  const activeLineIdx = useMemo(() => {
    if (typedCount === 0) return 0;
    const last = flatChars[typedCount - 1];
    return last ? last.lineIdx : CODING_SNIPPET_LINES.length - 1;
  }, [flatChars, typedCount]);

  return (
    <div
      ref={containerRef}
      className="flex h-full flex-col justify-between p-6 md:p-7"
    >
      {/* Clean IDE window header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
        </div>
        <span className="font-mono text-[11px] font-medium text-slate-400">
          portfolio.ts
        </span>
      </div>

      {/* Code viewport */}
      <div className="my-5 flex-1 overflow-hidden rounded-2xl bg-[#0F172B] p-4 sm:p-5 shadow-inner">
        <div className="font-mono text-[12px] sm:text-[13px] leading-[1.75]">
          {renderedLines.map((lineChars, idx) => (
            <div key={idx} className="flex min-h-[22px] items-center">
              <span className="mr-4 w-5 select-none text-right text-[11px] text-slate-600">
                {idx + 1}
              </span>
              <span className="whitespace-pre">
                {lineChars.map((c, cIdx) => (
                  <span key={cIdx} style={{ color: c.color }}>
                    {c.char}
                  </span>
                ))}
                {idx === activeLineIdx && (
                  <span className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-[#60A5FA] align-middle" />
                )}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom caption */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-[#211866]">
          Clean Architecture
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F9FC] px-3 py-1 text-[11px] font-medium text-[#4020F6]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#4020F6] animate-pulse" />
          Live Code
        </span>
      </div>
    </div>
  );
}
