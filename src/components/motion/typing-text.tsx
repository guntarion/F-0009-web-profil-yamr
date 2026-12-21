'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

/**
 * Typewriter effect: reveals `text` one character at a time, with a blinking caret.
 * Good for hero headlines and short taglines — keep `text` under ~80 chars.
 * If `text` can change while mounted, pass `key={text}` at the call site to restart the
 * animation cleanly (remount) instead of relying on internal state resets.
 */
export function TypingText({
  text,
  speedMs = 28,
  startDelayMs = 0,
  className,
  cursorClassName,
  onDone,
}: {
  text: string;
  speedMs?: number;
  startDelayMs?: number;
  className?: string;
  cursorClassName?: string;
  onDone?: () => void;
}) {
  const [n, setN] = useState(0);

  useEffect(() => {
    let id: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      id = setInterval(() => {
        setN((prev) => {
          if (prev >= text.length) {
            clearInterval(id);
            onDone?.();
            return prev;
          }
          return prev + 1;
        });
      }, speedMs);
    }, startDelayMs);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- re-run only when the source text changes
  }, [text, speedMs, startDelayMs]);

  const done = n >= text.length;

  return (
    <span className={className}>
      {text.slice(0, n)}
      {!done && <span className={cn('inline-block w-[0.55ch] -mb-0.5 bg-current animate-mk-blink', cursorClassName)}>&nbsp;</span>}
    </span>
  );
}

type PromptLine = { label: string; value: string; color?: string };

/**
 * Terminal-style block that types out several labeled lines in sequence (PERAN/KONTEKS/TUGAS style).
 * Pass `lines` in the order they should appear; each starts once the previous one finishes.
 * If `lines` can change while mounted, pass a `key` that changes with it to restart cleanly.
 */
export function TerminalTyping({ lines, speedMs = 14, className }: { lines: PromptLine[]; speedMs?: number; className?: string }) {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentLine = lines[lineIndex];
    if (!currentLine) return;
    const current = currentLine.value;
    if (charIndex >= current.length) {
      const next = setTimeout(() => {
        setLineIndex((i) => i + 1);
        setCharIndex(0);
      }, 260);
      return () => clearTimeout(next);
    }
    const id = setTimeout(() => setCharIndex((c) => c + 1), speedMs);
    return () => clearTimeout(id);
  }, [lineIndex, charIndex, lines, speedMs]);

  return (
    <div className={cn('rounded-2xl bg-foreground text-background px-3.5 py-3 font-mono text-[11px] leading-[1.6]', className)}>
      {lines.slice(0, lineIndex + 1).map((row, i) => {
        const shown = i < lineIndex ? row.value : row.value.slice(0, charIndex);
        const isCurrent = i === lineIndex && i < lines.length;
        return (
          <div key={row.label} className="flex gap-2">
            <span className="font-bold shrink-0" style={{ color: row.color }}>
              {row.label}:
            </span>
            <span>
              {shown}
              {isCurrent && shown.length < row.value.length && <span className="inline-block w-[7px] h-[13px] bg-background/80 align-middle animate-pulse ml-0.5" />}
            </span>
          </div>
        );
      })}
    </div>
  );
}
