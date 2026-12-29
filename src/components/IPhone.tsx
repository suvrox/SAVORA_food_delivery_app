"use client";
import type { CSSProperties, ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { useStore } from "@/lib/store";

export const IPHONE_W = 470;
export const IPHONE_H = 986;

export const FINISHES = [
  ["orange", "Cosmic Orange", "var(--finish-orange)"],
  ["silver", "Silver", "var(--finish-silver)"],
  ["blue", "Deep Blue", "var(--finish-blue)"],
] as const;
export type Finish = (typeof FINISHES)[number][0];

export type StatusTone = {
  /** Background behind the status bar. Omit for a transparent bar over full-bleed content. */
  bg?: string;
  light?: boolean;
  scrim?: boolean;
  lightHome?: boolean;
};

function StatusIcons() {
  return (
    <div className="ios-icons">
      <svg width="19" height="12" viewBox="0 0 19 12" fill="currentColor">
        <rect x="0" y="8" width="3.4" height="4" rx="1" />
        <rect x="5.1" y="5.8" width="3.4" height="6.2" rx="1" />
        <rect x="10.2" y="3.2" width="3.4" height="8.8" rx="1" />
        <rect x="15.3" y="0.4" width="3.4" height="11.6" rx="1" />
      </svg>
      <svg width="17" height="12.5" viewBox="0 0 17 12.5" fill="currentColor">
        <path d="M8.5 2.5c2.3 0 4.4.9 6 2.4.1.1.4.1.5 0l1.2-1.2c.1-.1.1-.4 0-.5A11.3 11.3 0 0 0 8.5 0 11.3 11.3 0 0 0 .8 3.2c-.1.1-.1.4 0 .5L2 4.9c.1.1.3.1.5 0a8.7 8.7 0 0 1 6-2.4Z" />
        <path d="M8.5 6.6c1.2 0 2.3.4 3.2 1.2.1.1.3.1.5 0l1.2-1.2c.1-.1.1-.4 0-.5A7.4 7.4 0 0 0 8.5 4.2c-1.8 0-3.5.7-4.9 1.9-.1.1-.1.4 0 .5l1.2 1.2c.1.1.3.1.5 0 .9-.8 2-1.2 3.2-1.2Z" />
        <path d="M10.6 9.4c.1-.1.1-.3 0-.5a3.4 3.4 0 0 0-4.2 0c-.1.2-.1.4 0 .5l1.8 1.9c.2.1.4.1.6 0l1.8-1.9Z" />
      </svg>
      <svg width="27.5" height="13" viewBox="0 0 27.5 13" fill="currentColor">
        <rect x="0.5" y="0.5" width="24" height="12" rx="3.8" fill="none" stroke="currentColor" opacity="0.38" />
        <rect x="2" y="2" width="21" height="9" rx="2.5" />
        <path d="M26 4.4v4.2c.8-.3 1.4-1.2 1.4-2.1s-.6-1.8-1.4-2.1Z" opacity="0.42" />
      </svg>
    </div>
  );
}

export function IPhone({ children, tone, scale, finish }: { children: ReactNode; tone: StatusTone; scale: number; finish: Finish }) {
  const { toast } = useStore();
  return (
    <div className="iphone-stage" style={{ "--s": scale } as CSSProperties}>
      <div className="iphone" data-finish={finish}>
        <span aria-hidden className="iphone-chrome">
          <span className="iphone-key l" style={{ top: 190, height: 38 }} />
          <span className="iphone-key l" style={{ top: 262, height: 70 }} />
          <span className="iphone-key l" style={{ top: 350, height: 70 }} />
          <span className="iphone-key r" style={{ top: 290, height: 108 }} />
          <span className="iphone-key r cam" style={{ top: 590, height: 96 }} />
          <span className="iphone-antenna" style={{ left: 0, top: 110, width: 5, height: 6 }} />
          <span className="iphone-antenna" style={{ right: 0, top: 110, width: 5, height: 6 }} />
          <span className="iphone-antenna" style={{ left: 0, bottom: 110, width: 5, height: 6 }} />
          <span className="iphone-antenna" style={{ right: 0, bottom: 110, width: 5, height: 6 }} />
        </span>
        <div className="iphone-screen">
          {children}
          {tone.scrim && <div aria-hidden className="iphone-chrome ios-scrim" />}
          <div aria-hidden className="iphone-chrome ios-status" data-tone={tone.light ? "light-ink" : undefined} style={{ backgroundColor: tone.bg ?? "transparent" }}>
            <span className="ios-time">9:41</span>
            <span className="ios-island"><span className="ios-lens" /></span>
            <StatusIcons />
          </div>
          <div aria-live="polite" className="pointer-events-none absolute inset-x-4 z-[65] flex justify-center" style={{ top: "calc(var(--safe-top) + 8px)" }}>
            <AnimatePresence>
              {toast && <motion.p key={toast} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="flex items-center gap-2 rounded-full bg-charcoal px-4 py-2.5 text-sm text-white shadow-lift"><Check size={16} className="shrink-0 text-amber" />{toast}</motion.p>}
            </AnimatePresence>
          </div>
          <div aria-hidden className="iphone-chrome ios-home" data-tone={tone.lightHome ? "light-ink" : undefined} />
        </div>
      </div>
    </div>
  );
}
