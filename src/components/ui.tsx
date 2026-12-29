"use client";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Check, Heart, Minus, Plus, Star, X } from "lucide-react";
import { motion } from "motion/react";
import { img } from "@/lib/img";
import { inr, type Dish } from "@/lib/data";
import { useStore } from "@/lib/store";

export function Logo({ light, className = "text-2xl" }: { light?: boolean; className?: string }) {
  return (
    <span className={`display inline-flex items-baseline ${light ? "text-white" : "text-charcoal"} ${className}`} style={{ letterSpacing: "0.02em" }}>
      SAV<span className="relative">O<span aria-hidden className="absolute inset-x-[28%] -bottom-[0.12em] h-[0.09em] rounded-full bg-orange" /></span>RA
    </span>
  );
}

export function Photo({ k, alt, className = "", pos, eager }: { k: string; alt: string; className?: string; pos?: string; eager?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={img(k)} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className={`photo ${className}`} style={pos ? { objectPosition: pos } : undefined} />;
}

export function Veg({ veg, label }: { veg: boolean; label?: boolean }) {
  const c = veg ? "var(--color-leaf)" : "var(--color-chili)";
  const t = veg ? "Vegetarian" : "Non-vegetarian";
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-stone" title={t}>
      <svg width="14" height="14" viewBox="0 0 14 14" role="img" aria-label={t} className="shrink-0">
        <rect x="0.75" y="0.75" width="12.5" height="12.5" rx="2" fill="var(--color-white)" stroke={c} strokeWidth="1.5" />
        {veg ? <circle cx="7" cy="7" r="3.2" fill={c} /> : <path d="M7 3.6 10.4 9.8H3.6Z" fill={c} />}
      </svg>
      {label && <span aria-hidden>{veg ? "Veg" : "Non-veg"}</span>}
    </span>
  );
}

export function Stars({ n, size = 14 }: { n: number; size?: number }) {
  return (
    <span className="inline-flex gap-0.5 text-orange" role="img" aria-label={`${n} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={size} strokeWidth={1.5} fill={i <= Math.round(n) ? "currentColor" : "none"} />)}
    </span>
  );
}

export function Rating({ n }: { n: number }) {
  return <span className="num inline-flex items-center gap-1 text-sm font-medium text-charcoal"><Star size={14} className="text-orange" fill="currentColor" strokeWidth={1.5} />{n.toFixed(1)}</span>;
}

export function Avatar({ name, size = 44, dark }: { name: string; size?: number; dark?: boolean }) {
  const ini = name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return <span aria-hidden style={{ width: size, height: size, fontSize: size * 0.36 }} className={`display grid shrink-0 place-items-center rounded-full ${dark ? "bg-charcoal text-white" : "bg-peach text-rust"}`}>{ini}</span>;
}

export function Qty({ value, onChange, min = 0, small }: { value: number; onChange: (n: number) => void; min?: number; small?: boolean }) {
  const s = small ? "size-8" : "size-10";
  return (
    <div className="inline-flex items-center rounded-element border border-line bg-white">
      <button type="button" aria-label="Decrease quantity" disabled={value <= min} onClick={() => onChange(value - 1)} className={`${s} grid place-items-center rounded-element hover:bg-peach disabled:opacity-30`}><Minus size={16} strokeWidth={1.5} /></button>
      <span className="num w-7 text-center text-sm font-medium text-charcoal" aria-live="polite">{value}</span>
      <button type="button" aria-label="Increase quantity" onClick={() => onChange(value + 1)} className={`${s} grid place-items-center rounded-element hover:bg-peach`}><Plus size={16} strokeWidth={1.5} /></button>
    </div>
  );
}

export function WishBtn({ d, className = "" }: { d: Dish; className?: string }) {
  const { wish, toggleWish } = useStore();
  const on = wish.includes(d.id);
  return (
    <button type="button" aria-pressed={on} aria-label={`${on ? "Remove" : "Add"} ${d.name} ${on ? "from" : "to"} wishlist`} onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWish(d.id); }}
      className={`icon-btn bg-white shadow-soft ${on ? "text-rust" : ""} ${className}`}>
      <Heart size={18} strokeWidth={1.75} fill={on ? "var(--color-orange)" : "none"} />
    </button>
  );
}

export function AddBtn({ d, className = "btn-primary btn-sm", label = "Add to cart" }: { d: Dish; className?: string; label?: string }) {
  const { add } = useStore();
  const [done, setDone] = useState(false);
  useEffect(() => { if (!done) return; const t = setTimeout(() => setDone(false), 1200); return () => clearTimeout(t); }, [done]);
  if (d.available === false) return <button type="button" disabled className={`btn ${className}`}>Sold out</button>;
  return (
    <button type="button" className={`btn ${className}`} onClick={() => { add(d.id); setDone(true); }} aria-label={`Add ${d.name} to cart`}>
      {done ? <Check size={16} strokeWidth={2} /> : <Plus size={16} strokeWidth={2} />}{done ? "Added" : label}
    </button>
  );
}

/* Adapted from 21st.dev Animated Tabs (HextaUI): a sliding selection highlight, controlled and accessible. */
export function Tabs<T extends string>({ tabs, value, onChange, label }: { tabs: readonly T[]; value: T; onChange: (t: T) => void; label: string }) {
  const id = useId();
  return (
    <div role="radiogroup" aria-label={label} className="no-bar inline-flex max-w-full gap-1 overflow-x-auto rounded-element bg-mist p-1">
      {tabs.map((t) => {
        const on = t === value;
        return (
          <button key={t} type="button" role="radio" aria-checked={on} onClick={() => onChange(t)}
            className={`relative min-h-9 shrink-0 rounded-inner px-3 text-sm font-medium whitespace-nowrap transition-colors ${on ? "text-white" : "text-ink hover:text-charcoal"}`}>
            {on && <motion.span layoutId={id} className="absolute inset-0 rounded-inner bg-charcoal" transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }} />}
            <span className="relative">{t}</span>
          </button>
        );
      })}
    </div>
  );
}

/* Adapted from 21st.dev Restaurant Menu Block: dish, dotted leader, price. */
export function Leader({ name, price, children }: { name: ReactNode; price: number | string; children?: ReactNode }) {
  return (
    <div>
      <div className="flex items-baseline gap-2">
        <span className="font-medium text-charcoal">{name}</span>
        <span aria-hidden className="min-w-4 flex-1 border-b border-dotted border-muted/60" />
        <span className="num font-medium text-charcoal">{typeof price === "number" ? inr(price) : price}</span>
      </div>
      {children && <div className="mt-1 text-sm text-stone">{children}</div>}
    </div>
  );
}

export function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-charcoal">{label}</span>
      {children}
      {error && <span role="alert" className="mt-1 block text-sm text-chili">{error}</span>}
    </label>
  );
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${on ? "bg-rust" : "bg-muted"}`}>
      <span className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow-soft transition-transform ${on ? "translate-x-5" : ""}`} />
    </button>
  );
}

export function Modal({ open, onClose, title, children, side }: { open: boolean; onClose: () => void; title: string; children: ReactNode; side?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) { d.showModal(); d.querySelector<HTMLElement>("input,textarea,select")?.focus(); }
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-label={title}
      className={`bg-white text-ink shadow-lift backdrop:bg-charcoal/50 ${side ? "my-0 mr-0 ml-auto h-dvh max-h-dvh w-full max-w-md" : "m-auto max-h-[88dvh] w-[calc(100%-2rem)] max-w-lg rounded-container"}`}>
      {open && (
        <motion.div initial={{ opacity: 0, x: side ? 24 : 0, y: side ? 0 : 8 }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ duration: 0.24 }} className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <h2 className="text-lg font-semibold">{title}</h2>
            <button type="button" className="icon-btn" aria-label="Close" onClick={onClose}><X size={18} strokeWidth={1.5} /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-5">{children}</div>
        </motion.div>
      )}
    </dialog>
  );
}

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "orange" | "green" | "red" }) {
  const t = { neutral: "bg-mist text-ink", orange: "bg-peach text-rust", green: "bg-leaf-soft text-leaf", red: "bg-chili-soft text-chili" }[tone];
  return <span className={`inline-flex items-center gap-1 rounded-inner px-2 py-0.5 text-xs font-medium whitespace-nowrap ${t}`}>{children}</span>;
}

export function SectionHead({ title, text, action, light }: { title: string; text?: string; action?: ReactNode; light?: boolean }) {
  return (
    <div className="mb-10 grid gap-4 md:mb-14 md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] md:items-end">
      <h2 className={`display text-section ${light ? "text-white" : ""}`}>{title}</h2>
      <div className="space-y-3">
        {text && <p className={light ? "text-fog" : "text-stone"}>{text}</p>}
        {action}
      </div>
    </div>
  );
}
