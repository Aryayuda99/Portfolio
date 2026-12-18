import { useEffect, useMemo, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { CODING_SNIPPET_LINES } from '../../data/skills';

interface RenderedToken {
  text: string;
  color: string;
}

export function CodeTypingShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  // Pause typing completely when scrolled off-screen to save CPU
  const isInView = useInView(containerRef, { once: false, amount: 0.1 });

  const totalChars = useMemo(() => {
    let count = 0;
    for (const line of CODING_SNIPPET_LINES) {
      if (line.length === 0) {
        count += 1;
      } else {
        for (const token of line) {
          count += token.text.length;
        }
      }
    }
    return count;
  }, []);

  const [typedCount, setTypedCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setTypedCount(totalChars);
      return;
    }

    let timer: number;
    if (typedCount < totalChars) {
      timer = window.setTimeout(() => {
        setTypedCount((prev) => Math.min(prev + 2, totalChars));
      }, 32);
    } else {
      timer = window.setTimeout(() => {
        setTypedCount(0);
      }, 3600);
    }

    return () => window.clearTimeout(timer);
  }, [isInView, typedCount, totalChars]);

  const { renderedLines, activeLineIdx } = useMemo(() => {
    let remaining = typedCount;
    let lastActiveLine = 0;

    const lines: RenderedToken[][] = CODING_SNIPPET_LINES.map(
      (line, lineIdx) => {
        if (remaining <= 0) return [];
        if (line.length === 0) {
          remaining -= 1;
          lastActiveLine = lineIdx;
          return [];
        }

        const tokens: RenderedToken[] = [];
        for (const token of line) {
          if (remaining <= 0) break;
          const sliceLen = Math.min(remaining, token.text.length);
          tokens.push({
            text: token.text.slice(0, sliceLen),
            color: token.color,
          });
          remaining -= sliceLen;
          lastActiveLine = lineIdx;
        }
        return tokens;
      }
    );

    return {
      renderedLines: lines,
      activeLineIdx: typedCount === 0 ? 0 : lastActiveLine,
    };
  }, [typedCount]);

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
          {renderedLines.map((lineTokens, idx) => (
            <div key={idx} className="flex min-h-[19px] items-center">
              <span className="mr-3 w-4 select-none text-right text-[10.5px] text-slate-500">
                {idx + 1}
              </span>
              <span className="whitespace-pre">
                {lineTokens.map((token, tIdx) => (
                  <span key={tIdx} style={{ color: token.color }}>
                    {token.text}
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
