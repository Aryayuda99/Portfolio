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
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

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
      className="flex h-full min-w-0 flex-col justify-between bg-[#0B132B] p-5 text-white sm:p-6"
    >
      {/* Top IDE window header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[10.5px] font-medium text-[#7DD3FC]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] animate-pulse" />
          Live Code
        </span>
      </div>

      {/* Live Coding Animation Viewport */}
      <div className="mt-3.5 flex-1 overflow-hidden rounded-xl bg-white/[0.04] p-3.5 ring-1 ring-white/10">
        <div className="font-mono text-[11.5px] leading-[1.6] sm:text-[12px]">
          {renderedLines.map((lineChars, idx) => (
            <div key={idx} className="flex min-h-[19px] items-center">
              <span className="mr-3 w-4 select-none text-right text-[10.5px] text-slate-500">
                {idx + 1}
              </span>
              <span className="whitespace-pre">
                {lineChars.map((c, cIdx) => (
                  <span key={cIdx} style={{ color: c.color }}>
                    {c.char}
                  </span>
                ))}
                {idx === activeLineIdx && (
                  <span className="ml-0.5 inline-block h-3.5 w-[2px] animate-pulse bg-[#60A5FA] align-middle" />
                )}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
