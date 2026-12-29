"use client";
import { useMemo, useState, type ReactNode } from "react";
import { Bike, Boxes, ChartLine, LayoutDashboard, Layers, Menu as MenuI, MessageSquare, Pencil, Plus, Receipt, Search, Settings, Tag, Trash2, Users, UtensilsCrossed, X } from "lucide-react";
import { CATEGORIES, inr, STAGES, type Category, type Dish } from "@/lib/data";
import { useStore, type Order } from "@/lib/store";
import { Avatar, Badge, Field, Logo, Modal, Photo, Stars, Tabs, Toggle, Veg } from "@/components/ui";

const NAV = [
  ["overview", "Overview", LayoutDashboard], ["orders", "Orders", Receipt], ["menu", "Menu", UtensilsCrossed], ["categories", "Categories", Layers],
  ["inventory", "Inventory", Boxes], ["delivery", "Delivery", Bike], ["customers", "Customers", Users], ["coupons", "Offers and coupons", Tag],
  ["analytics", "Analytics", ChartLine], ["reviews", "Reviews", MessageSquare], ["settings", "Settings", Settings],
] as const;

function Card({ title, right, children, className = "" }: { title?: string; right?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`panel min-w-0 ${className}`}>
      {title && <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-4 pb-3"><h2 className="font-semibold">{title}</h2>{right}</div>}
      {children}
    </section>
  );
}
function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead><tr className="border-y border-line bg-mist/60">{head.map((h, i) => <th key={i} scope="col" className="px-5 py-2.5 font-medium text-stone">{h}</th>)}</tr></thead>
        <tbody className="[&_td]:px-5 [&_td]:py-3 [&_tr]:border-b [&_tr]:border-line [&_tr:hover]:bg-warm [&_tr:last-child]:border-0">{children}</tbody>
      </table>
    </div>
  );
}
function Find({ v, on, ph = "Search" }: { v: string; on: (s: string) => void; ph?: string }) {
  return <div className="relative w-full sm:w-60"><Search size={16} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-stone" /><input type="search" aria-label={ph} placeholder={ph} className="field min-h-10 pl-9" value={v} onChange={(e) => on(e.target.value)} /></div>;
}
const Status = ({ s }: { s: number }) => <Badge tone={s === 4 ? "green" : s === 0 ? "orange" : "neutral"}>{STAGES[s]}</Badge>;
const PERIOD = ["7 days", "30 days", "90 days"] as const;
type P = (typeof PERIOD)[number];

function series(p: P) {
  const n = p === "7 days" ? 7 : p === "30 days" ? 15 : 18;
  const mul = p === "7 days" ? 1 : p === "30 days" ? 2 : 5;
  const lab = (i: number) => p === "7 days" ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i] : `D${i * mul + 1}`;
  return Array.from({ length: n }, (_, i) => {
    const wk = [0.8, 0.85, 0.9, 1, 1.25, 1.45, 1.3][i % 7];
    const v = Math.round((42000 + i * 900 + Math.sin(i * 1.7) * 3500) * wk * mul);
    return { l: lab(i), v, prev: Math.round(v * (0.86 + ((i * 7) % 5) / 50)) };
  });
}

function RevenueChart({ data }: { data: ReturnType<typeof series> }) {
  const [h, setH] = useState<number | null>(null);
  const W = window.innerWidth < 640 ? 340 : 720, Hh = W < 400 ? 220 : 240, pad = 40;
  const max = Math.ceil(Math.max(...data.map((d) => d.v)) / 20000) * 20000;
  const x = (i: number) => pad + (i / (data.length - 1)) * (W - pad - 12);
  const y = (v: number) => 12 + (1 - v / max) * (Hh - 40);
  const line = (k: "v" | "prev") => data.map((d, i) => `${i ? "L" : "M"}${x(i)} ${y(d[k])}`).join(" ");
  const sel = h ?? data.length - 1;
  return (
    <div className="px-5 pb-5">
      <div className="mb-2 flex flex-wrap items-center gap-4 text-sm">
        <span className="flex items-center gap-2"><span className="h-0.5 w-4 bg-orange" />This period</span>
        <span className="flex items-center gap-2"><span className="h-0.5 w-4 bg-muted" />Previous period</span>
        <span className="num ml-auto font-medium text-charcoal">{data[sel].l}: {inr(data[sel].v)}</span>
      </div>
      <svg viewBox={`0 0 ${W} ${Hh}`} className="chart w-full" role="img" aria-label="Revenue trend chart" onMouseLeave={() => setH(null)}>
        {[0, 0.25, 0.5, 0.75, 1].map((t) => <g key={t}><line x1={pad} x2={W - 12} y1={y(max * t)} y2={y(max * t)} stroke="var(--color-line)" /><text x={pad - 8} y={y(max * t) + 4} textAnchor="end" fontSize="12" fill="var(--color-stone)">{t ? `${Math.round((max * t) / 1000)}k` : 0}</text></g>)}
        <path d={`${line("v")} L${x(data.length - 1)} ${y(0)} L${pad} ${y(0)}Z`} fill="var(--color-peach)" />
        <path d={line("prev")} fill="none" stroke="var(--color-muted)" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d={line("v")} fill="none" stroke="var(--color-orange)" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx={x(sel)} cy={y(data[sel].v)} r="5" fill="var(--color-orange)" stroke="var(--color-white)" strokeWidth="2" />
        {data.map((d, i) => i % Math.ceil(data.length / (W < 400 ? 4 : 7)) === 0 && <text key={i} x={x(i)} y={Hh - 6} textAnchor="middle" fontSize="12" fill="var(--color-stone)">{d.l}</text>)}
        {data.map((_, i) => <rect key={i} x={x(i) - (W / data.length) / 2} y="0" width={W / data.length} height={Hh} fill="transparent" onMouseEnter={() => setH(i)} onClick={() => setH(i)} />)}
      </svg>
    </div>
  );
}

function Bars({ rows }: { rows: [string, number][] }) {
  const m = Math.max(...rows.map((r) => r[1]));
  return <ul className="space-y-4 px-5 pb-5">{rows.map(([l, v], i) => (
    <li key={l}><div className="mb-1.5 flex justify-between text-sm"><span className="text-charcoal">{l}</span><span className="num text-stone">{inr(v)}</span></div>
      <div className="h-1.5 rounded-full bg-mist"><div className={`h-full rounded-full ${i === 0 ? "bg-orange" : "bg-muted"}`} style={{ width: `${(v / m) * 100}%` }} /></div></li>
  ))}</ul>;
}

function Overview() {
  const { admin } = useStore();
  const [p, setP] = useState<P>("7 days");
  const d = useMemo(() => series(p), [p]);
  const rev = d.reduce((a, b) => a + b.v, 0), prev = d.reduce((a, b) => a + b.prev, 0);
  const base = Math.round(rev / 720);
  const pending = admin.filter((o) => o.stage < 4).length;
  const done = base + admin.filter((o) => o.stage === 4).length;
  const stats: [string, string, string][] = [
    ["Revenue", inr(rev), `+${Math.round((rev / prev - 1) * 100)}% vs previous ${p}`],
    ["Total orders", (done + pending).toLocaleString("en-IN"), `Avg ${inr(rev / (done + pending))} per order`],
    ["Pending orders", String(pending), "In progress right now"],
    ["Completed orders", done.toLocaleString("en-IN"), `Delivered in last ${p}`],
    ["Active customers", Math.round(done * 0.64).toLocaleString("en-IN"), `Ordered in last ${p}`],
  ];
  return (
    <div className="space-y-5">
      <Tabs tabs={PERIOD} value={p} onChange={setP} label="Period" />
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        {stats.map(([l, v, n], i) => (
          <div key={l} className={`panel p-4 ${i === 0 ? "col-span-2 border-orange md:col-span-1" : ""}`}>
            <dt className="text-sm text-stone">{l}</dt><dd className="num mt-1 text-2xl font-semibold text-charcoal">{v}</dd><dd className="mt-1 text-xs text-stone">{n}</dd>
          </div>
        ))}
      </dl>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <Card title="Revenue overview"><RevenueChart data={d} /></Card>
        <Card title="Sales by category"><Bars rows={([["Burgers", 0.26], ["Pizza", 0.21], ["Indian Cuisine", 0.19], ["Combos", 0.13], ["Pasta", 0.1], ["Desserts", 0.06]] as const).map(([k, f]) => [k, Math.round(rev * f)])} /></Card>
      </div>
      <Card title="Recent orders" right={<a href="#/admin/orders" className="text-sm font-medium text-rust">View all</a>}>
        <Table head={["Order", "Customer", "Items", "Total", "Status"]}>
          {admin.slice(0, 6).map((o) => <tr key={o.id}><td className="num font-medium text-charcoal">{o.id}</td><td>{o.name}</td><td className="num">{o.items.reduce((a, i) => a + i.qty, 0)}</td><td className="num">{inr(o.total)}</td><td><Status s={o.stage} /></td></tr>)}
        </Table>
      </Card>
    </div>
  );
}

function Orders() {
  const { admin, setStage, dish } = useStore();
  const [f, setF] = useState("All");
  const [q, setQ] = useState("");
  const [view, setView] = useState<Order | null>(null);
  const l = admin.filter((o) => (f === "All" || STAGES[o.stage] === f || (f === "Pending" && o.stage < 4)) && (o.id + o.name).toLowerCase().includes(q.toLowerCase()));
  return (
    <Card>
      <div className="flex flex-wrap gap-3 p-4">
        <Find v={q} on={setQ} ph="Search orders" />
        <select aria-label="Filter by status" className="field min-h-10 w-auto" value={f} onChange={(e) => setF(e.target.value)}>{["All", "Pending", ...STAGES].map((s) => <option key={s}>{s}</option>)}</select>
      </div>
      <Table head={["Order", "Customer", "Placed", "Total", "Payment", "Status", ""]}>
        {l.map((o) => <tr key={o.id}>
          <td><button className="num link-u font-medium text-charcoal" onClick={() => setView(o)}>{o.id}</button></td>
          <td>{o.name}</td><td className="num text-stone">{new Date(o.placed).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}</td>
          <td className="num">{inr(o.total)}</td><td>{o.pay}</td><td><Status s={o.stage} /></td>
          <td className="text-right">{o.stage < 4 && <button className="btn btn-ghost btn-sm min-h-8" onClick={() => setStage(o.id, o.stage + 1)}>{["Accept", "Ready", "Dispatch", "Complete"][o.stage]}</button>}</td>
        </tr>)}
        {!l.length && <tr><td colSpan={7} className="py-10 text-center text-stone">No orders match.</td></tr>}
      </Table>
      <Modal open={!!view} onClose={() => setView(null)} title={view?.id ?? ""}>
        {view && <div className="space-y-3 text-sm"><p className="font-medium text-charcoal">{view.name}</p><p>{view.address}</p><ul className="border-y border-line py-3">{view.items.map((i) => <li key={i.key}>{i.qty} × {dish(i.id)?.name}</li>)}</ul><p className="num font-semibold">{inr(view.total)}, {view.pay}</p></div>}
      </Modal>
    </Card>
  );
}

function MenuAdmin() {
  const { dishes, setDishes, setToast } = useStore();
  const [q, setQ] = useState("");
  const [c, setC] = useState("All");
  const [ed, setEd] = useState<Dish | null>(null);
  const l = dishes.filter((d) => (c === "All" || d.cat === c) && d.name.toLowerCase().includes(q.toLowerCase()));
  const blank: Dish = { id: "", name: "", desc: "", price: 299, veg: true, cat: "Burgers", image: "b-orange", ingredients: [], rating: 4.5, time: 20, available: true };
  return (
    <Card>
      <div className="flex flex-wrap gap-3 p-4">
        <Find v={q} on={setQ} ph="Search dishes" />
        <select aria-label="Category" className="field min-h-10 w-auto" value={c} onChange={(e) => setC(e.target.value)}><option>All</option>{CATEGORIES.map((x) => <option key={x.name}>{x.name}</option>)}</select>
        <button className="btn btn-primary btn-sm ml-auto min-h-10" onClick={() => setEd(blank)}><Plus size={16} />Add dish</button>
      </div>
      <Table head={["Dish", "Category", "Price", "Rating", "Available", ""]}>
        {l.map((d) => <tr key={d.id}>
          <td><div className="flex items-center gap-3"><span className="size-10 shrink-0 overflow-hidden rounded-inner"><Photo k={d.image} alt="" /></span><Veg veg={d.veg} /><span className="font-medium text-charcoal">{d.name}</span></div></td>
          <td>{d.cat}</td><td className="num">{inr(d.price)}</td><td className="num">{d.rating.toFixed(1)}</td>
          <td><Toggle label={`${d.name} available`} on={d.available !== false} onChange={(v) => setDishes(dishes.map((x) => x.id === d.id ? { ...x, available: v } : x))} /></td>
          <td className="whitespace-nowrap text-right"><button className="icon-btn size-8" aria-label={`Edit ${d.name}`} onClick={() => setEd(d)}><Pencil size={15} /></button>
            {!SIGN.has(d.id) && <button className="icon-btn size-8" aria-label={`Delete ${d.name}`} onClick={() => setDishes(dishes.filter((x) => x.id !== d.id))}><Trash2 size={15} /></button>}</td>
        </tr>)}
      </Table>
      <Modal open={!!ed} onClose={() => setEd(null)} title={ed?.id ? "Edit dish" : "Add dish"}>
        {ed && <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setDishes(ed.id ? dishes.map((x) => x.id === ed.id ? ed : x) : [...dishes, { ...ed, id: "d" + Date.now() }]); setToast("Menu updated"); setEd(null); }}>
          <Field label="Name"><input required className="field" value={ed.name} onChange={(e) => setEd({ ...ed, name: e.target.value })} /></Field>
          <Field label="Description"><textarea required rows={2} className="field" value={ed.desc} onChange={(e) => setEd({ ...ed, desc: e.target.value })} /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Price (₹)"><input required type="number" min={1} className="field" value={ed.price} onChange={(e) => setEd({ ...ed, price: +e.target.value })} /></Field>
            <Field label="Category"><select className="field" value={ed.cat} onChange={(e) => { const cat = e.target.value as Category; setEd({ ...ed, cat, image: ed.id ? ed.image : CATEGORIES.find((x) => x.name === cat)!.image }); }}>{CATEGORIES.map((x) => <option key={x.name}>{x.name}</option>)}</select></Field>
          </div>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={ed.veg} onChange={(e) => setEd({ ...ed, veg: e.target.checked })} />Vegetarian</label>
          <button className="btn btn-primary w-full">Save dish</button>
        </form>}
      </Modal>
    </Card>
  );
}
const SIGN = new Set(["truffle", "pizza", "alfredo", "wings", "fries", "lava", "stack", "combo", "family", "weekend", "biryani"]);

function Cats() {
  const { dishes } = useStore();
  const [off, setOff] = useState<string[]>([]);
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {CATEGORIES.map((c) => { const n = dishes.filter((d) => d.cat === c.name).length; const on = !off.includes(c.name); return (
        <section key={c.name} className="panel overflow-hidden">
          <div className={`aspect-[16/10] transition-opacity ${on ? "" : "opacity-40"}`}><Photo k={c.image} alt="" /></div>
          <div className="flex items-center justify-between gap-3 p-4"><div><h2 className="font-semibold">{c.name}</h2><p className="text-sm text-stone">{n} dishes</p></div><Toggle label={`Show ${c.name}`} on={on} onChange={(v) => setOff(v ? off.filter((x) => x !== c.name) : [...off, c.name])} /></div>
        </section>); })}
    </div>
  );
}

const INV0 = [["Mozzarella", "kg", 18, 10], ["Chicken thigh", "kg", 7, 12], ["Basmati rice", "kg", 42, 20], ["Brioche buns", "pcs", 64, 80], ["Paneer", "kg", 9, 6], ["Fresh cream", "L", 4, 8], ["Dark chocolate", "kg", 6, 3], ["Tomatoes", "kg", 25, 15], ["Delivery boxes", "pcs", 310, 200], ["Alphonso pulp", "kg", 2, 5]] as const;
function Inventory() {
  const [inv, setInv] = useState(INV0.map(([n, u, q, m]) => ({ n: n as string, u: u as string, q: q as number, m: m as number })));
  const [f, setF] = useState<"All" | "Low stock">("All");
  const low = inv.filter((i) => i.q < i.m).length;
  return (
    <Card title={`${low} items below minimum`} right={<Tabs tabs={["All", "Low stock"] as const} value={f} onChange={setF} label="Filter inventory" />}>
      <Table head={["Item", "In stock", "Minimum", "Level", "Status", ""]}>
        {inv.filter((i) => f === "All" || i.q < i.m).map((i) => { const lo = i.q < i.m; return (
          <tr key={i.n}><td className="font-medium text-charcoal">{i.n}</td><td className="num">{i.q} {i.u}</td><td className="num text-stone">{i.m} {i.u}</td>
            <td><div className="h-1.5 w-28 rounded-full bg-mist"><div className={`h-full rounded-full ${lo ? "bg-chili" : "bg-leaf"}`} style={{ width: `${Math.min(100, (i.q / (i.m * 2)) * 100)}%` }} /></div></td>
            <td><Badge tone={lo ? "red" : "green"}>{lo ? "Low" : "Healthy"}</Badge></td>
            <td className="text-right"><button className="btn btn-ghost btn-sm min-h-8" onClick={() => setInv(inv.map((x) => x.n === i.n ? { ...x, q: x.q + x.m } : x))}>Restock +{i.m}</button></td></tr>); })}
      </Table>
    </Card>
  );
}

function Delivery() {
  const { admin, setAdmin } = useStore();
  const riders = ["Ravi", "Imran", "Suresh", "Deepak"];
  const act = admin.filter((o) => o.stage >= 1 && o.stage < 4);
  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{riders.map((r) => { const n = act.filter((o) => o.rider === r).length; return (
        <div key={r} className="panel flex items-center gap-3 p-4"><Avatar name={r} size={40} /><div className="flex-1"><p className="font-medium text-charcoal">{r}</p><p className="text-sm text-stone">{n} active</p></div><Badge tone={n ? "orange" : "green"}>{n ? "On duty" : "Free"}</Badge></div>); })}</div>
      <Card title="Live deliveries">
        <Table head={["Order", "Drop-off", "Status", "Rider"]}>
          {act.map((o) => <tr key={o.id}><td className="num font-medium text-charcoal">{o.id}</td><td className="max-w-64 truncate">{o.address}</td><td><Status s={o.stage} /></td>
            <td><select aria-label={`Rider for ${o.id}`} className="field min-h-9 w-auto" value={o.rider} onChange={(e) => setAdmin(admin.map((x) => x.id === o.id ? { ...x, rider: e.target.value } : x))}>{riders.map((r) => <option key={r}>{r}</option>)}</select></td></tr>)}
        </Table>
      </Card>
    </div>
  );
}

function Customers() {
  const { admin } = useStore();
  const [q, setQ] = useState("");
  const [t, setT] = useState<"All" | "Loyal" | "Regular">("All");
  const rows = admin.map((o, i) => { const n = 2 + ((i * 5) % 23); return { o, n, spend: n * o.total, tier: n > 12 ? "Loyal" : "Regular" }; }).filter((r) => r.o.name.toLowerCase().includes(q.toLowerCase()) && (t === "All" || r.tier === t));
  return (
    <Card>
      <div className="flex flex-wrap gap-3 p-4"><Find v={q} on={setQ} ph="Search customers" /><Tabs tabs={["All", "Loyal", "Regular"] as const} value={t} onChange={setT} label="Tier" /></div>
      <Table head={["Customer", "Phone", "Orders", "Lifetime spend", "Tier"]}>
        {rows.map((r) => <tr key={r.o.id}><td><div className="flex items-center gap-3"><Avatar name={r.o.name} size={32} /><span className="font-medium text-charcoal">{r.o.name}</span></div></td><td className="num text-stone">{r.o.phone || "Not given"}</td><td className="num">{r.n}</td><td className="num">{inr(r.spend)}</td><td><Badge tone={r.tier === "Loyal" ? "orange" : "neutral"}>{r.tier}</Badge></td></tr>)}
      </Table>
    </Card>
  );
}

function Coupons() {
  const { coupons, setCoupons } = useStore();
  const [o, setO] = useState(false);
  const [c, setC] = useState({ code: "", value: 10, min: 499 });
  return (
    <Card title="Coupons" right={<button className="btn btn-primary btn-sm" onClick={() => setO(true)}><Plus size={16} />New coupon</button>}>
      <Table head={["Code", "Offer", "Minimum", "Redemptions", "Active"]}>
        {coupons.map((x, i) => <tr key={x.code}><td className="font-semibold text-rust">{x.code}</td><td>{x.title}</td><td className="num">{inr(x.min)}</td><td className="num">{i < 4 ? [312, 188, 96, 41][i] : 0}</td><td><Toggle label={`${x.code} active`} on={x.active} onChange={(v) => setCoupons(coupons.map((y) => y.code === x.code ? { ...y, active: v } : y))} /></td></tr>)}
      </Table>
      <Modal open={o} onClose={() => setO(false)} title="New coupon">
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); const code = c.code.toUpperCase().replace(/\s/g, ""); if (!coupons.some((x) => x.code === code)) setCoupons([...coupons, { code, kind: "pct", value: c.value, min: c.min, title: `${c.value}% off orders above ${inr(c.min)}`, active: true }]); setO(false); }}>
          <Field label="Code"><input required minLength={4} className="field uppercase" value={c.code} onChange={(e) => setC({ ...c, code: e.target.value })} /></Field>
          <div className="grid grid-cols-2 gap-3"><Field label="Discount %"><input type="number" min={1} max={80} required className="field" value={c.value} onChange={(e) => setC({ ...c, value: +e.target.value })} /></Field><Field label="Minimum (₹)"><input type="number" min={0} required className="field" value={c.min} onChange={(e) => setC({ ...c, min: +e.target.value })} /></Field></div>
          <button className="btn btn-primary w-full">Create coupon</button>
        </form>
      </Modal>
    </Card>
  );
}

function Analytics() {
  const { dishes } = useStore();
  const hours = [8, 14, 26, 31, 18, 9, 7, 11, 22, 38, 46, 40, 24, 12];
  const m = Math.max(...hours);
  const pay: [string, number, string][] = [["UPI", 58, "bg-orange"], ["Card", 29, "bg-charcoal"], ["Cash", 13, "bg-muted"]];
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card title="Orders by hour">
        <div className="chart flex h-56 items-end gap-1.5 px-5" role="img" aria-label="Orders peak at 8 pm">{hours.map((h, i) => <div key={i} title={`${h} orders`} className={`flex-1 rounded-t-inner ${h === m ? "bg-orange" : "bg-fog"}`} style={{ height: `${(h / m) * 100}%` }} />)}</div>
        <div className="flex justify-between px-5 pt-2 pb-5 text-xs text-stone"><span>10 am</span><span>2 pm</span><span>6 pm</span><span>11 pm</span></div>
      </Card>
      <Card title="Payment mix">
        <div className="px-5 pb-5">
          <div className="flex h-4 gap-0.5 overflow-hidden rounded-full">{pay.map(([l, v, c]) => <div key={l} className={c} style={{ width: `${v}%` }} />)}</div>
          <ul className="mt-4 grid grid-cols-3 gap-3">{pay.map(([l, v, c]) => <li key={l}><p className="flex items-center gap-2 text-sm text-stone"><span className={`size-2.5 rounded-sm ${c}`} />{l}</p><p className="num text-2xl font-semibold text-charcoal">{v}%</p></li>)}</ul>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-4"><div><dt className="text-sm text-stone">Average delivery</dt><dd className="num text-xl font-semibold text-charcoal">27 min</dd></div><div><dt className="text-sm text-stone">Repeat customers</dt><dd className="num text-xl font-semibold text-charcoal">42%</dd></div></dl>
        </div>
      </Card>
      <Card title="Top dishes" className="lg:col-span-2">
        <Table head={["Dish", "Category", "Orders", "Revenue"]}>
          {dishes.filter((d) => d.tag === "Bestseller").map((d, i) => { const n = 420 - i * 41; return <tr key={d.id}><td className="font-medium text-charcoal">{d.name}</td><td>{d.cat}</td><td className="num">{n}</td><td className="num">{inr(n * d.price)}</td></tr>; })}
        </Table>
      </Card>
    </div>
  );
}

function ReviewsAdmin() {
  const { reviews, setReviews, dish } = useStore();
  const [ed, setEd] = useState<number | null>(null);
  const [txt, setTxt] = useState("");
  const up = (id: number, p: object) => setReviews(reviews.map((r) => (r.id === id ? { ...r, ...p } : r)));
  return (
    <Card title={`Average rating ${(reviews.reduce((a, r) => a + r.stars, 0) / reviews.length).toFixed(1)}`}>
      <ul className="divide-y divide-line border-t border-line">{reviews.map((r) => (
        <li key={r.id} className="flex gap-4 p-5"><Avatar name={r.name} size={40} />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3"><span className="font-medium text-charcoal">{r.name}</span><Stars n={r.stars} /><span className="text-sm text-stone">{dish(r.dish)?.name}</span>{r.hidden && <Badge>Hidden</Badge>}</div>
            <p className="mt-1.5 max-w-[70ch] text-sm">{r.text}</p>
            {r.reply && ed !== r.id && <p className="mt-2 border-l-2 border-line pl-3 text-sm text-stone">Your reply: {r.reply}</p>}
            {ed === r.id ? <form className="mt-3 flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); up(r.id, { reply: txt }); setEd(null); }}><input autoFocus required aria-label="Reply" className="field min-h-10 flex-1" value={txt} onChange={(e) => setTxt(e.target.value)} /><button className="btn btn-primary btn-sm min-h-10">Post reply</button></form>
              : <div className="mt-2 flex gap-4 text-sm font-medium"><button className="text-rust" onClick={() => { setEd(r.id); setTxt(r.reply ?? ""); }}>{r.reply ? "Edit reply" : "Reply"}</button><button className="text-stone" onClick={() => up(r.id, { hidden: !r.hidden })}>{r.hidden ? "Show" : "Hide"}</button></div>}
          </div></li>))}</ul>
    </Card>
  );
}

function SettingsAdmin() {
  const { settings, setSettings, setToast } = useStore();
  const [s, setS] = useState(settings);
  return (
    <form className="grid max-w-4xl gap-5 lg:grid-cols-2" onSubmit={(e) => { e.preventDefault(); setSettings(s); setToast("Settings saved"); }}>
      <Card title="Restaurant"><div className="space-y-4 px-5 pb-5">
        <Field label="Restaurant name"><input required className="field" value={s.name} onChange={(e) => setS({ ...s, name: e.target.value })} /></Field>
        <Field label="Contact number"><input className="field" value={s.phone} onChange={(e) => setS({ ...s, phone: e.target.value })} /></Field>
        <div className="grid grid-cols-2 gap-3"><Field label="Delivery fee (₹)"><input type="number" min={0} className="field" value={s.delivery} onChange={(e) => setS({ ...s, delivery: +e.target.value })} /></Field><Field label="GST %"><input type="number" min={0} max={28} className="field" value={s.tax} onChange={(e) => setS({ ...s, tax: +e.target.value })} /></Field></div>
      </div></Card>
      <Card title="Operations"><div className="px-5 pb-5">
        {([["open", "Accepting orders"], ["auto", "Auto-accept orders"], ["notify", "Low stock alerts"]] as const).map(([k, l]) => <div key={k} className="flex min-h-12 items-center justify-between border-b border-line text-sm last:border-0"><span className="text-charcoal">{l}</span><Toggle label={l} on={s[k]} onChange={(v) => setS({ ...s, [k]: v })} /></div>)}
        <button className="btn btn-primary mt-4 w-full">Save settings</button>
      </div></Card>
    </form>
  );
}

const VIEWS = { overview: Overview, orders: Orders, menu: MenuAdmin, categories: Cats, inventory: Inventory, delivery: Delivery, customers: Customers, coupons: Coupons, analytics: Analytics, reviews: ReviewsAdmin, settings: SettingsAdmin };

export default function Admin({ view }: { view: string }) {
  const v = (view in VIEWS ? view : "overview") as keyof typeof VIEWS;
  const V = VIEWS[v];
  const { settings, admin } = useStore();
  const [open, setOpen] = useState(false);
  const pend = admin.filter((o) => o.stage === 0).length;
  const side = (
    <div className="flex h-full flex-col bg-white">
      <div className="flex h-16 items-center justify-between px-5"><a href="#/" aria-label="Savora website"><Logo className="text-xl" /></a><button className="icon-btn lg:hidden" aria-label="Close navigation" onClick={() => setOpen(false)}><X size={18} /></button></div>
      <nav aria-label="Admin" className="flex-1 space-y-0.5 overflow-y-auto px-3 py-2">
        {NAV.map(([k, l, I]) => (
          <a key={k} href={`#/admin/${k}`} onClick={() => setOpen(false)} aria-current={v === k ? "page" : undefined} className={`relative flex h-9 items-center gap-2.5 rounded-element px-3 text-sm font-medium transition-colors ${v === k ? "bg-peach text-rust" : "text-ink hover:bg-mist"}`}>
            <I size={17} strokeWidth={1.5} />{l}{k === "orders" && pend > 0 && <span className="num ml-auto rounded-inner bg-orange px-1.5 text-xs text-charcoal">{pend}</span>}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-3 border-t border-line p-4"><Avatar name="Kitchen Manager" size={36} dark /><div className="min-w-0"><p className="truncate text-sm font-medium text-charcoal">{settings.name}</p><p className="text-xs text-stone">Sample data</p></div></div>
    </div>
  );
  return (
    <div className="min-h-[calc(100dvh-45px)] bg-mist lg:grid lg:grid-cols-[256px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-dvh border-r border-line lg:block">{side}</aside>
      {open && <div className="fixed inset-0 z-50 bg-charcoal/40 lg:hidden" onClick={() => setOpen(false)}><div className="h-full w-64" onClick={(e) => e.stopPropagation()}>{side}</div></div>}
      <div className="min-w-0">
        <header className="flex h-16 items-center gap-3 border-b border-line bg-white px-4 sm:px-6">
          <button className="icon-btn -ml-2 lg:hidden" aria-label="Open navigation" onClick={() => setOpen(true)}><MenuI size={20} strokeWidth={1.5} /></button>
          <h1 className="min-w-0 flex-1 truncate text-lg font-semibold">{NAV.find((n) => n[0] === v)![1]}</h1>
          <Badge tone={settings.open ? "green" : "red"}>{settings.open ? "Open" : "Closed"}</Badge>
        </header>
        <main className="mx-auto max-w-[1440px] p-4 sm:p-6"><V key={v} /></main>
      </div>
    </div>
  );
}
