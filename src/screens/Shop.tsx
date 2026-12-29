"use client";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Clock, Search, ShoppingBag, Ticket } from "lucide-react";
import { CATEGORIES, inr, type Dish } from "@/lib/data";
import { go, query, useStore } from "@/lib/store";
import { AddBtn, Badge, Field, Photo, Rating, Tabs, Veg, WishBtn } from "@/components/ui";
import { AddressLine, Bill, CartLines, CouponBox, Customize, etaFor, OrderItems, PayPicker, Rider, SimControls, Timeline, TrackMap } from "@/components/Ordering";

export function PageTitle({ title, text }: { title: string; text?: string }) {
  return (
    <div className="bg-warm">
      <div className="wrap py-12 lg:py-16">
        <h1 className="display text-section">{title}</h1>
        {text && <p className="mt-3 max-w-[60ch] text-stone">{text}</p>}
      </div>
    </div>
  );
}

export function DishCard({ d }: { d: Dish }) {
  return (
    <article className="flex flex-col">
      <div className="relative aspect-[5/4] overflow-hidden rounded-container">
        <a href={`#/dish/${d.id}`} aria-label={`View ${d.name}`} className="block size-full"><Photo k={d.image} alt={d.name} /></a>
        {d.tag && <span className={`absolute top-3 left-3 rounded-inner px-2 py-1 text-xs font-semibold ${d.tag === "Bestseller" ? "bg-orange text-charcoal" : "bg-white text-charcoal"}`}>{d.tag}</span>}
        <WishBtn d={d} className="absolute top-3 right-3" />
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <Veg veg={d.veg} label /><Rating n={d.rating} />
      </div>
      <h3 className="display mt-1.5 text-xl"><a href={`#/dish/${d.id}`} className="hover:text-rust">{d.name}</a></h3>
      <p className="mt-1 line-clamp-2 flex-1 text-sm text-stone">{d.desc}</p>
      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="num text-lg font-semibold text-charcoal">{inr(d.price)}</span>
        <AddBtn d={d} />
      </div>
    </article>
  );
}

const DIET = ["All", "Veg", "Non-veg"] as const;

export function MenuPage() {
  const { dishes, setCoupon, coupons, totals, settings } = useStore();
  const [cat, setCat] = useState("All");
  const [diet, setDiet] = useState<(typeof DIET)[number]>("All");
  const [tag, setTag] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("rec");
  const [offer, setOffer] = useState<string | null>(null);
  useEffect(() => {
    const p = query();
    setCat(p.get("cat") || "All");
    setQ(p.get("q") || "");
    const o = p.get("offer");
    setOffer(o);
    if (o) setCoupon(o);
  }, [setCoupon]);

  const list = useMemo(() => {
    const l = dishes.filter((d) => (cat === "All" || d.cat === cat) && (diet === "All" || (diet === "Veg") === d.veg) && (!tag || d.tag === tag)
      && (d.name + " " + d.desc + " " + d.ingredients.join(" ")).toLowerCase().includes(q.toLowerCase()));
    if (sort === "low") l.sort((a, b) => a.price - b.price);
    if (sort === "high") l.sort((a, b) => b.price - a.price);
    if (sort === "rate") l.sort((a, b) => b.rating - a.rating);
    return l;
  }, [dishes, cat, diet, tag, q, sort]);
  const reset = () => { setCat("All"); setDiet("All"); setTag(null); setQ(""); };
  const c = coupons.find((x) => x.code === offer);

  return (
    <>
      <div className="bg-warm">
        <div className="wrap grid gap-6 py-10 md:grid-cols-2 md:items-end lg:py-14">
          <h1 className="display text-section">The Savora menu</h1>
          <div className="relative">
            <Search size={18} strokeWidth={1.5} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-stone" />
            <input type="search" aria-label="Search dishes" placeholder="Search dishes or ingredients" className="field min-h-12 pl-11" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
        </div>
      </div>
      <div className="sticky top-16 z-30 border-b border-line bg-white lg:top-18">
        <div className="wrap no-bar flex gap-2 overflow-x-auto py-3" role="group" aria-label="Categories">
          {["All", ...CATEGORIES.map((x) => x.name)].map((n) => <button key={n} className="chip" aria-pressed={cat === n} onClick={() => setCat(n)}>{n}</button>)}
        </div>
      </div>
      <div className="wrap pt-6 pb-24">
        {c && <p className="mb-5 flex items-center gap-3 rounded-element bg-peach p-3 text-sm text-charcoal"><Ticket size={18} className="text-rust" /><span><b className="font-semibold">{c.code}</b> is on your cart: {c.title.toLowerCase()}.</span></p>}
        {!settings.open && <p className="mb-5 rounded-element bg-chili-soft p-3 text-sm text-chili">This kitchen is currently closed for orders.</p>}
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <Tabs tabs={DIET} value={diet} onChange={setDiet} label="Diet" />
          {["Bestseller", "Popular"].map((t) => <button key={t} className="chip" aria-pressed={tag === t} onClick={() => setTag(tag === t ? null : t)}>{t === "Bestseller" ? "Bestsellers" : "Popular"}</button>)}
          <span className="num ml-auto text-sm text-stone" aria-live="polite">{list.length} dishes</span>
          <select aria-label="Sort dishes" className="field w-auto" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="rec">Recommended</option><option value="rate">Top rated</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option>
          </select>
        </div>
        {list.length ? (
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{list.map((d) => <DishCard key={d.id} d={d} />)}</div>
        ) : (
          <div className="rounded-container bg-mist px-6 py-16 text-center">
            <h2 className="display text-2xl">Nothing matches those filters</h2>
            <button className="btn btn-dark mt-5" onClick={reset}>Clear filters</button>
          </div>
        )}
      </div>
      {totals.count > 0 && (
        <a href="#/cart" className="fixed bottom-20 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-element bg-charcoal px-5 py-3 text-sm whitespace-nowrap text-white shadow-lift md:bottom-6">
          <ShoppingBag size={18} strokeWidth={1.5} className="text-amber" /><span className="num">{totals.count} in cart</span><span className="num font-semibold">{inr(totals.subtotal)}</span>
        </a>
      )}
    </>
  );
}

export function DishPage({ id }: { id: string }) {
  const { dish, dishes } = useStore();
  const d = dish(id);
  if (!d) return <PageTitle title="Dish not found" />;
  const more = dishes.filter((x) => x.cat === d.cat && x.id !== d.id).slice(0, 3);
  return (
    <div className="wrap py-8 lg:py-12">
      <a href={`#/menu?cat=${encodeURIComponent(d.cat)}`} className="inline-flex items-center gap-2 text-sm font-medium text-stone hover:text-rust"><ArrowLeft size={16} />Back to {d.cat}</a>
      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative aspect-square overflow-hidden rounded-container lg:aspect-[4/4.4]">
            <Photo k={d.image} alt={d.name} eager />
            <WishBtn d={d} className="absolute top-4 right-4" />
          </div>
        </div>
        <div>
          <h1 className="display text-4xl lg:text-5xl">{d.name}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
            <Veg veg={d.veg} label /><Rating n={d.rating} />
            <span className="inline-flex items-center gap-1 text-stone"><Clock size={14} strokeWidth={1.5} />{d.time} min</span>
            {d.tag && <Badge tone="orange">{d.tag}</Badge>}
          </div>
          <p className="mt-5 max-w-[55ch] text-lg">{d.desc}</p>
          <p className="display num mt-5 text-3xl text-charcoal">{inr(d.price)}</p>
          <h2 className="mt-8 font-semibold">Ingredients</h2>
          <p className="mt-2 text-stone">{d.ingredients.join(", ")}</p>
          <div className="mt-8 border-t border-line pt-8"><Customize d={d} /></div>
        </div>
      </div>
      {more.length > 0 && (
        <section className="mt-20">
          <h2 className="display mb-6 text-3xl">More from {d.cat}</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{more.map((m) => <DishCard key={m.id} d={m} />)}</div>
        </section>
      )}
    </div>
  );
}

export function EmptyCart() {
  return (
    <div className="wrap py-24 text-center">
      <h1 className="display text-section">Your cart is empty</h1>
      <p className="mt-3 text-stone">Add a few dishes from the menu to get started.</p>
      <a href="#/menu" className="btn btn-primary mt-6">Browse the menu</a>
    </div>
  );
}

export function CartPage() {
  const { cart, dishes } = useStore();
  if (!cart.length) return <EmptyCart />;
  const extras = dishes.filter((d) => (d.cat === "Beverages" || d.cat === "Desserts" || d.id === "fries") && !cart.some((c) => c.id === d.id)).slice(0, 4);
  return (
    <>
      <PageTitle title="Your cart" />
      <div className="wrap grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div>
          <CartLines />
          <h2 className="display mt-10 mb-4 text-2xl">Complete your meal</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {extras.map((d) => (
              <div key={d.id} className="flex items-center gap-3 rounded-element border border-line p-2">
                <div className="size-14 shrink-0 overflow-hidden rounded-inner"><Photo k={d.image} alt="" /></div>
                <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-charcoal">{d.name}</p><p className="num text-sm text-stone">{inr(d.price)}</p></div>
                <AddBtn d={d} label="Add" className="btn-ghost btn-sm" />
              </div>
            ))}
          </div>
        </div>
        <aside className="panel h-fit space-y-5 p-6 lg:sticky lg:top-28" aria-label="Order total">
          <CouponBox />
          <Bill />
          <a href="#/checkout" className="btn btn-primary w-full">Proceed to checkout</a>
        </aside>
      </div>
    </>
  );
}

export function useCheckoutForm() {
  const s = useStore();
  const [f, setF] = useState({ name: s.user?.name ?? "", phone: s.user?.phone ?? "", email: s.user?.email ?? "", address: "", note: "", pay: "UPI" });
  const [err, setErr] = useState<Record<string, string>>({});
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => { setF((x) => ({ ...x, [k]: e.target.value })); setErr((x) => ({ ...x, [k]: "" })); };
  useEffect(() => { if (s.user) setF((x) => ({ ...x, name: x.name || s.user!.name, phone: x.phone || s.user!.phone, email: x.email || s.user!.email, address: x.address || s.addresses[0]?.line || "" })); }, [s.user, s.addresses]);
  const valid = () => {
    const e: Record<string, string> = {};
    if (f.name.trim().length < 2) e.name = "Enter your name";
    if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\D/g, "").slice(-10)) || f.phone.replace(/\D/g, "").length < 10) e.phone = "Enter a 10 digit mobile number";
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Check the email address";
    if (f.address.trim().length < 8) e.address = "Enter your delivery address";
    setErr(e);
    return !Object.keys(e).length;
  };
  return { f, setF, set, err, valid };
}

export function CheckoutPage() {
  const { cart, totals, placeOrder, user, addresses, settings } = useStore();
  const { f, setF, set, err, valid } = useCheckoutForm();
  if (!cart.length) return <EmptyCart />;
  const num = (n: number, t: string) => <h2 className="mb-4 flex items-center gap-3 text-lg font-semibold"><span className="num grid size-7 place-items-center rounded-full bg-peach text-sm text-rust">{n}</span>{t}</h2>;
  return (
    <>
      <PageTitle title="Checkout" />
      <form noValidate className="wrap grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_24rem]" onSubmit={(e) => {
        e.preventDefault();
        if (!valid()) { requestAnimationFrame(() => (document.querySelector('[aria-invalid="true"]') as HTMLElement | null)?.focus()); return; }
        const o = placeOrder(f);
        go(`/track/${o.id}`);
      }}>
        <div className="space-y-10">
          <section>{num(1, "Customer information")}
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" error={err.name}><input className="field" autoComplete="name" aria-invalid={!!err.name} value={f.name} onChange={set("name")} /></Field>
              <Field label="Contact number" error={err.phone}><input className="field" type="tel" autoComplete="tel" placeholder="98765 43210" aria-invalid={!!err.phone} value={f.phone} onChange={set("phone")} /></Field>
              <div className="sm:col-span-2"><Field label="Email (optional)" error={err.email}><input className="field" type="email" autoComplete="email" aria-invalid={!!err.email} value={f.email} onChange={set("email")} /></Field></div>
            </div>
          </section>
          <section>{num(2, "Delivery address")}
            {user && <div className="mb-3 flex flex-wrap gap-2">{addresses.map((a) => <button type="button" key={a.id} className="chip" aria-pressed={f.address === a.line} onClick={() => setF({ ...f, address: a.line })}>{a.label}</button>)}</div>}
            <div className="space-y-4">
              <Field label="Address" error={err.address}><textarea className="field" rows={3} autoComplete="street-address" placeholder="Flat, building, street and PIN code" aria-invalid={!!err.address} value={f.address} onChange={set("address")} /></Field>
              <Field label="Delivery instructions"><input className="field" placeholder="Leave at the door, ring twice" value={f.note} onChange={set("note")} /></Field>
            </div>
          </section>
          <section>{num(3, "Payment method")}<PayPicker value={f.pay} onChange={(pay) => setF({ ...f, pay })} /></section>
        </div>
        <aside className="panel h-fit space-y-5 p-6 lg:sticky lg:top-28" aria-label="Order summary">
          <h2 className="text-lg font-semibold">Order summary</h2>
          <OrderItems o={{ items: cart }} />
          <div className="border-t border-line pt-4"><Bill /></div>
          <button className="btn btn-primary w-full" disabled={!settings.open}>{settings.open ? `Place order for ${inr(totals.total)}` : "Kitchen closed"}</button>
        </aside>
      </form>
    </>
  );
}

export function TrackPage({ id }: { id?: string }) {
  const { orders } = useStore();
  const o = id ? orders.find((x) => x.id === id) : orders[0];
  if (!o) return (
    <div className="wrap py-24 text-center">
      <h1 className="display text-section">No order to track yet</h1>
      <p className="mt-3 text-stone">Place an order and its progress will show here.</p>
      <a href="#/menu" className="btn btn-primary mt-6">Order online</a>
    </div>
  );
  return (
    <div className="wrap py-10 lg:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="display text-section">{o.stage < 4 ? `Arriving in ${etaFor(o.stage)} min` : "Delivered"}</h1>
          <p className="num mt-2 text-stone">Order {o.id}, placed at {new Date(o.placed).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}</p>
        </div>
        <SimControls order={o} />
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <TrackMap stage={o.stage} className="h-80 rounded-container lg:h-[560px]" />
        <div className="panel p-6"><Timeline stage={o.stage} /></div>
      </div>
      <div className="mt-8 grid gap-8 md:grid-cols-3">
        <section><h2 className="mb-3 font-semibold">Delivery partner</h2><Rider order={o} /></section>
        <section><h2 className="mb-3 font-semibold">Delivering to</h2><p className="text-sm font-medium text-charcoal">{o.name}, {o.phone}</p><div className="mt-1"><AddressLine text={o.address} /></div>{o.note && <p className="mt-2 text-sm text-stone">{o.note}</p>}</section>
        <section><h2 className="mb-3 font-semibold">Your order</h2><OrderItems o={o} /><p className="num mt-3 flex justify-between border-t border-line pt-3 font-semibold text-charcoal"><span>{o.pay}</span><span>{inr(o.total)}</span></p></section>
      </div>
    </div>
  );
}
