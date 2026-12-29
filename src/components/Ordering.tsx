"use client";
import { useEffect, useRef, useState } from "react";
import { Banknote, Bike, Check, CreditCard, House, MapPin, MessageCircle, Minus, Pause, Phone, Play, Plus, ShoppingBag, Smartphone, Store, Ticket, Trash2, X, LocateFixed } from "lucide-react";
import { inr, optionsFor, STAGES, type Dish, type Option } from "@/lib/data";
import { unitPrice, useStore, type Order } from "@/lib/store";
import { Avatar, Field, Photo, Qty } from "./ui";

export function Customize({ d, onDone, compact }: { d: Dish; onDone?: () => void; compact?: boolean }) {
  const { add } = useStore();
  const o = optionsFor(d);
  const [size, setSize] = useState<Option>(o.sizes[0]);
  const [custom, setCustom] = useState<string[]>([]);
  const [addons, setAddons] = useState<Option[]>([]);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");
  const total = (d.price + size.price + addons.reduce((a, b) => a + b.price, 0)) * qty;
  const flip = <T,>(l: T[], v: T) => (l.includes(v) ? l.filter((x) => x !== v) : [...l, v]);
  return (
    <div className="space-y-6">
      <fieldset>
        <legend className="mb-2 font-semibold text-charcoal">Size</legend>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(0,1fr))] gap-2">
          {o.sizes.map((s) => (
            <label key={s.name} className={`flex cursor-pointer flex-col rounded-element border px-3 py-2.5 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-rust ${size.name === s.name ? "border-orange bg-peach" : "border-line hover:border-amber"}`}>
              <input type="radio" name={`size-${d.id}`} className="sr-only" checked={size.name === s.name} onChange={() => setSize(s)} />
              <span className="text-sm font-medium text-charcoal">{s.name}</span>
              <span className="num text-xs text-stone">{inr(d.price + s.price)}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-2 font-semibold text-charcoal">Make it yours</legend>
        <div className="flex flex-wrap gap-2">
          {o.custom.map((c) => <button key={c} type="button" className="chip" aria-pressed={custom.includes(c)} onClick={() => setCustom(flip(custom, c))}>{c}</button>)}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-1 font-semibold text-charcoal">Add-ons</legend>
        {o.addons.map((a) => {
          const on = addons.some((x) => x.name === a.name);
          return (
            <label key={a.name} className="flex min-h-11 cursor-pointer items-center gap-3 border-b border-line text-sm">
              <input type="checkbox" className="size-4" checked={on} onChange={() => setAddons(on ? addons.filter((x) => x.name !== a.name) : [...addons, a])} />
              <span className="flex-1 text-charcoal">{a.name}</span>
              <span className="num text-stone">+{inr(a.price)}</span>
            </label>
          );
        })}
      </fieldset>
      <Field label="Cooking instructions">
        <textarea className="field min-h-20" rows={2} placeholder="Less oil, sauce on the side" value={note} onChange={(e) => setNote(e.target.value)} />
      </Field>
      <div className={`flex flex-wrap items-center gap-3 ${compact ? "ios-footer sticky bottom-0 -mx-4 border-t border-line bg-white px-4 py-3" : ""}`}>
        <Qty value={qty} onChange={setQty} min={1} />
        <button type="button" disabled={d.available === false} className="btn btn-primary min-w-40 flex-1" onClick={() => { add(d.id, { size, addons, custom, note, qty }); onDone?.(); }}>
          <ShoppingBag size={16} strokeWidth={1.75} /> Add <span className="num">{inr(total)}</span>
        </button>
      </div>
    </div>
  );
}

export function CartLines() {
  const { cart, dish, setQty } = useStore();
  return (
    <ul className="divide-y divide-line">
      {cart.map((i) => {
        const d = dish(i.id);
        if (!d) return null;
        return (
          <li key={i.key} className="flex gap-3 py-4">
            <div className="size-18 shrink-0 overflow-hidden rounded-element"><Photo k={d.image} alt={d.name} /></div>
            <div className="min-w-0 flex-1">
              <div className="flex justify-between gap-2">
                <p className="font-medium text-charcoal">{d.name}</p>
                <p className="num font-medium text-charcoal">{inr(unitPrice(i, d) * i.qty)}</p>
              </div>
              <p className="text-sm text-stone">{i.size.name}{i.custom.length ? `, ${i.custom.join(", ")}` : ""}</p>
              {i.addons.length > 0 && <p className="text-sm text-stone">With {i.addons.map((a) => a.name.toLowerCase()).join(", ")}</p>}
              {i.note && <p className="text-sm text-stone">Note: {i.note}</p>}
              <div className="mt-2 flex items-center gap-2">
                <Qty small value={i.qty} onChange={(n) => setQty(i.key, n)} />
                <button type="button" className="icon-btn size-8 text-stone" aria-label={`Remove ${d.name}`} onClick={() => setQty(i.key, 0)}><Trash2 size={16} strokeWidth={1.5} /></button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function CouponBox() {
  const { applyCoupon, setCoupon, totals, coupons } = useStore();
  const [code, setCode] = useState("");
  const [err, setErr] = useState<string | null>(null);
  if (totals.applied) return (
    <div className="flex items-center gap-3 rounded-element bg-leaf-soft px-3 py-2.5 text-sm text-leaf">
      <Ticket size={16} strokeWidth={1.75} /><span className="flex-1"><b className="font-semibold">{totals.applied.code}</b> applied</span>
      <button type="button" aria-label="Remove coupon" onClick={() => setCoupon(null)} className="p-1"><X size={16} /></button>
    </div>
  );
  return (
    <form onSubmit={(e) => { e.preventDefault(); setErr(applyCoupon(code)); }}>
      <div className="flex gap-2">
        <input className="field uppercase placeholder:normal-case" aria-label="Coupon code" aria-invalid={!!err} placeholder="Coupon code" value={code} onChange={(e) => { setCode(e.target.value); setErr(null); }} />
        <button className="btn btn-dark" disabled={!code.trim()}>Apply</button>
      </div>
      {err && <p role="alert" className="mt-1.5 text-sm text-chili">{err}</p>}
      <div className="mt-2 flex flex-wrap gap-1.5">
        {coupons.filter((c) => c.active).map((c) => (
          <button key={c.code} type="button" title={c.title} onClick={() => { setCode(c.code); setErr(applyCoupon(c.code)); }} className="rounded-inner border border-dashed border-amber px-2 py-1 text-xs font-medium text-rust hover:bg-peach">{c.code}</button>
        ))}
      </div>
    </form>
  );
}

export function Bill() {
  const { totals: t, settings } = useStore();
  const row = (l: string, v: string, c = "") => <div className={`flex justify-between py-1 text-sm ${c}`}><dt>{l}</dt><dd className="num">{v}</dd></div>;
  return (
    <dl>
      {row("Subtotal", inr(t.subtotal))}
      {t.discount > 0 && row("Coupon discount", "−" + inr(t.discount), "text-leaf")}
      {row("Delivery", t.delivery ? inr(t.delivery) : "Free")}
      {row(`Taxes (${settings.tax}% GST)`, inr(t.tax))}
      <div className="mt-2 flex justify-between border-t border-line pt-3 text-base font-semibold text-charcoal"><dt>Total</dt><dd className="num">{inr(t.total)}</dd></div>
    </dl>
  );
}

export const PAYS = [
  { id: "UPI", icon: Smartphone, note: "GPay, PhonePe, Paytm" },
  { id: "Card", icon: CreditCard, note: "Credit or debit card" },
  { id: "Cash on delivery", icon: Banknote, note: "Pay the rider at your door" },
];

export function PayPicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <fieldset className="grid gap-2">
      <legend className="sr-only">Payment method</legend>
      {PAYS.map(({ id, icon: I, note }) => (
        <label key={id} className={`flex cursor-pointer items-center gap-3 rounded-element border p-3 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-rust ${value === id ? "border-orange bg-peach" : "border-line hover:border-amber"}`}>
          <input type="radio" name="pay" className="sr-only" checked={value === id} onChange={() => onChange(id)} />
          <I size={18} strokeWidth={1.5} className="text-stone" />
          <span className="flex-1"><span className="block text-sm font-medium text-charcoal">{id}</span><span className="block text-xs text-stone">{note}</span></span>
          {value === id && <Check size={18} className="text-rust" />}
        </label>
      ))}
      <p className="text-xs text-stone">Demo checkout. No payment is collected.</p>
    </fieldset>
  );
}

export function OrderItems({ o }: { o: Pick<Order, "items"> }) {
  const { dish } = useStore();
  return (
    <ul className="space-y-2 text-sm">
      {o.items.map((i) => {
        const d = dish(i.id);
        return <li key={i.key} className="flex justify-between gap-3"><span>{i.qty} × {d?.name ?? "Item"}</span><span className="num">{inr(unitPrice(i, d) * i.qty)}</span></li>;
      })}
    </ul>
  );
}

export function Timeline({ stage }: { stage: number }) {
  const notes = ["We have your order", "The kitchen is firing your dishes", "Packed and waiting at the pass", "Your rider is on the way", "Enjoy your meal"];
  return (
    <ol>
      {STAGES.map((s, i) => {
        const done = i < stage, now = i === stage;
        return (
          <li key={s} className="relative flex gap-4 pb-5 last:pb-0" aria-current={now ? "step" : undefined}>
            {i < 4 && <span aria-hidden className={`absolute top-7 bottom-0 left-[13px] w-0.5 ${done ? "bg-orange" : "bg-line"}`} />}
            <span className={`relative grid size-7 shrink-0 place-items-center rounded-full border-2 text-xs font-semibold ${done ? "border-orange bg-orange text-charcoal" : now ? "border-orange bg-white text-rust" : "border-line bg-white text-stone"}`}>
              {done || (now && i === 4) ? <Check size={14} strokeWidth={2.5} /> : i + 1}
            </span>
            <div>
              <p className={`font-medium ${i <= stage ? "text-charcoal" : "text-stone"}`}>{s}</p>
              <p className="text-sm text-stone">{notes[i]}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

const ROUTE: [number, number][] = [[90, 270], [90, 190], [190, 190], [190, 120], [300, 120], [300, 70], [350, 70]];
export function TrackMap({ stage, className = "h-80" }: { stage: number; className?: string }) {
  const [z, setZ] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number } | null>(null);
  const [pick, setPick] = useState<string | null>(null);
  const lens = ROUTE.slice(1).map((p, i) => Math.hypot(p[0] - ROUTE[i][0], p[1] - ROUTE[i][1]));
  const total = lens.reduce((a, b) => a + b, 0);
  const prog = stage < 3 ? 0 : stage === 3 ? 0.55 : 1;
  let left = total * prog, pos = ROUTE[0];
  for (let i = 0; i < lens.length; i++) {
    if (left <= lens[i]) { const t = left / lens[i]; pos = [ROUTE[i][0] + (ROUTE[i + 1][0] - ROUTE[i][0]) * t, ROUTE[i][1] + (ROUTE[i + 1][1] - ROUTE[i][1]) * t]; break; }
    left -= lens[i]; pos = ROUTE[i + 1];
  }
  const d = ROUTE.map((p, i) => (i ? "L" : "M") + p.join(" ")).join(" ");
  const pct = (x: number, y: number) => ({ left: `${(x / 440) * 100}%`, top: `${(y / 340) * 100}%` });
  return (
    <div className={`relative touch-none overflow-hidden bg-map select-none ${className}`}
      onPointerDown={(e) => { if ((e.target as HTMLElement).closest("button")) return; drag.current = { x: e.clientX - pan.x, y: e.clientY - pan.y }; e.currentTarget.setPointerCapture(e.pointerId); }}
      onPointerMove={(e) => { if (drag.current) setPan({ x: e.clientX - drag.current.x, y: e.clientY - drag.current.y }); }}
      onPointerUp={() => (drag.current = null)}>
      <div className="absolute top-1/2 left-1/2 aspect-[440/340] w-full max-w-[720px] cursor-grab transition-transform duration-200 ease-out active:transition-none" style={{ transform: `translate(calc(-50% + ${pan.x}px), calc(-50% + ${pan.y}px)) scale(${z})` }}>
        <svg viewBox="0 0 440 340" className="map-chart absolute inset-0 size-full overflow-visible" aria-label="Simulated delivery route map" role="img">
          {[-4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8].flatMap((r) => [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8].map((c) => <rect key={`${r}${c}`} x={c * 80 - 20} y={r * 70 - 10} width={66} height={56} rx={4} fill={(r + c) % 4 === 0 ? "var(--color-leaf-soft)" : "var(--color-line)"} />))}
          <path d="M90 -300V660M190 -300V660M300 -300V660M-300 70H760M-300 120H760M-300 190H760M-300 270H760" stroke="var(--color-white)" strokeWidth="8" />
          <path d={d} fill="none" stroke="var(--color-amber)" strokeWidth="5" strokeDasharray="2 7" strokeLinecap="round" strokeLinejoin="round" />
          <path d={d} fill="none" stroke="var(--color-orange)" strokeWidth="5" strokeDasharray={total} strokeDashoffset={total * (1 - prog)} strokeLinecap="round" strokeLinejoin="round" style={{ transition: "stroke-dashoffset .6s" }} />
        </svg>
        {([["Restaurant", ROUTE[0], Store], ["Your address", ROUTE[ROUTE.length - 1], House]] as const).map(([n, p, I]) => (
          <button key={n} type="button" aria-label={n} onClick={() => setPick(pick === n ? null : n)} style={pct(p[0], p[1])} className="absolute grid size-9 -translate-1/2 place-items-center rounded-full bg-charcoal text-white shadow-soft"><I size={16} strokeWidth={1.75} /></button>
        ))}
        {stage >= 3 && <span style={pct(pos[0], pos[1])} className="absolute grid size-10 -translate-1/2 place-items-center rounded-full border-2 border-white bg-orange text-charcoal shadow-lift"><Bike size={18} /></span>}
      </div>
      {pick && <p role="status" className="absolute top-3 left-3 map-top rounded-element bg-white px-3 py-1.5 text-sm font-medium text-charcoal shadow-soft">{pick}</p>}
      <div className="absolute top-3 right-3 map-top flex flex-col overflow-hidden rounded-element bg-white shadow-soft">
        <button type="button" className="icon-btn rounded-none" aria-label="Zoom in" onClick={() => setZ(Math.min(2, z + 0.25))}><Plus size={16} /></button>
        <button type="button" className="icon-btn rounded-none" aria-label="Zoom out" onClick={() => setZ(Math.max(0.75, z - 0.25))}><Minus size={16} /></button>
        <button type="button" className="icon-btn rounded-none" aria-label="Recentre map" onClick={() => { setZ(1); setPan({ x: 0, y: 0 }); }}><LocateFixed size={16} /></button>
      </div>
      <p className="absolute bottom-3 left-3 rounded-inner bg-white/90 px-2 py-1 text-xs text-stone">Simulated map. Drag to pan.</p>
    </div>
  );
}

export const etaFor = (s: number) => [32, 24, 16, 8, 0][s];

export function useSim(order?: Order) {
  const { setStage } = useStore();
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play || !order) return;
    if (order.stage >= 4) { setPlay(false); return; }
    const t = setTimeout(() => setStage(order.id, order.stage + 1), 3500);
    return () => clearTimeout(t);
  });
  return { play, setPlay, next: () => order && setStage(order.id, Math.min(4, order.stage + 1)) };
}

export function SimControls({ order }: { order: Order }) {
  const { play, setPlay, next } = useSim(order);
  if (order.stage >= 4) return null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" className="btn btn-ghost btn-sm" onClick={next}>Next stage</button>
      <button type="button" className="btn btn-ghost btn-sm" onClick={() => setPlay(!play)}>{play ? <Pause size={14} /> : <Play size={14} />}{play ? "Pause" : "Auto-play"}</button>
      <span className="text-xs text-stone">Demo simulation</span>
    </div>
  );
}

export function Rider({ order }: { order: Order }) {
  const [act, setAct] = useState<string | null>(null);
  const name = order.rider ?? "Ravi";
  return (
    <div>
      <div className="flex items-center gap-3">
        <Avatar name={name} />
        <div className="min-w-0 flex-1"><p className="font-medium text-charcoal">{name}</p><p className="text-sm text-stone">Delivery partner</p></div>
        <button type="button" className="icon-btn border border-line" aria-label={`Message ${name}`} onClick={() => setAct("Message")}><MessageCircle size={18} strokeWidth={1.5} /></button>
        <button type="button" className="icon-btn bg-orange" aria-label={`Call ${name}`} onClick={() => setAct("Call")}><Phone size={18} strokeWidth={1.5} /></button>
      </div>
      {act === "Call" && <p role="status" className="mt-3 rounded-element bg-mist p-3 text-sm">Calls are disabled in this demo. <button className="link-u" onClick={() => setAct(null)}>Dismiss</button></p>}
      {act === "Message" && <MessageBox onClose={() => setAct(null)} />}
    </div>
  );
}

function MessageBox({ onClose }: { onClose: () => void }) {
  const [m, setM] = useState("");
  const [log, setLog] = useState<string[]>([]);
  return (
    <form className="mt-3 space-y-2" onSubmit={(e) => { e.preventDefault(); if (m.trim()) { setLog([...log, m]); setM(""); } }}>
      {log.map((l, i) => <p key={i} className="ml-auto w-fit max-w-[80%] rounded-element bg-peach px-3 py-1.5 text-sm">{l}<span className="block text-xs text-stone">Demo only, not sent</span></p>)}
      <div className="flex gap-2">
        <input className="field" aria-label="Message" placeholder="I am at the gate" value={m} onChange={(e) => setM(e.target.value)} />
        <button className="btn btn-dark btn-sm min-h-11">Send</button>
        <button type="button" className="icon-btn" aria-label="Close messages" onClick={onClose}><X size={16} /></button>
      </div>
    </form>
  );
}

export function AddressLine({ text }: { text: string }) {
  return <p className="flex gap-2 text-sm"><MapPin size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-stone" />{text}</p>;
}
