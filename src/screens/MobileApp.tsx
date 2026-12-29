"use client";
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { motion } from "motion/react";
import { Check, ChevronDown, ChevronLeft, ChevronRight, Clock, Copy, CreditCard, Gift, Heart, House, LifeBuoy, MapPin, Plus, Receipt, Search, Settings, Share2, ShoppingBag, SlidersHorizontal, Store, Tag, Trash2, User, Wallet, X } from "lucide-react";
import { CATEGORIES, inr, KITCHENS, STAGES, type Dish, type Kitchen } from "@/lib/data";
import { go, useStore, type Order } from "@/lib/store";
import { AddBtn, Avatar, Badge, Field, Logo, Photo, Rating, Toggle, Veg, WishBtn } from "@/components/ui";
import { AddressLine, Bill, CartLines, CouponBox, Customize, etaFor, OrderItems, PAYS, PayPicker, Rider, SimControls, Timeline, TrackMap } from "@/components/Ordering";
import { FINISHES, IPhone, IPHONE_H, IPHONE_W, type Finish, type StatusTone } from "@/components/IPhone";
import { LoginFlow } from "./Info";

const SCREENS: [string, string][] = [["splash", "Splash"], ["onboard", "Onboarding"], ["login", "Login"], ["home", "Home"], ["list", "Restaurants"], ["rest/grill", "Restaurant detail"], ["dish/truffle", "Food details"], ["cart", "Cart"], ["checkout", "Checkout"], ["track", "Order tracking"], ["profile", "Profile"], ["offers", "Offers and rewards"]];
const to = (s: string) => go(`/app/${s}`);
const href = (s: string) => `#/app/${s}`;

function Bar({ title, back = "home", right }: { title: string; back?: string; right?: ReactNode }) {
  return (
    <div className="sticky top-0 z-20 grid h-13 grid-cols-[40px_1fr_40px] items-center gap-2 border-b border-line bg-white px-2 md:h-11">
      <a href={href(back)} className="icon-btn rounded-full" aria-label="Back"><ChevronLeft size={24} strokeWidth={1.75} /></a>
      <h1 className="min-w-0 truncate text-center text-base font-semibold">{title}</h1>
      {right ?? <span />}
    </div>
  );
}
function SearchIn({ v, on, ph }: { v: string; on: (s: string) => void; ph: string }) {
  return (
    <div className="relative">
      <Search size={18} strokeWidth={1.5} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-stone" />
      <input type="search" aria-label={ph} placeholder={ph} className="field min-h-12 bg-mist pl-10" style={{ borderColor: "transparent" }} value={v} onChange={(e) => on(e.target.value)} />
    </div>
  );
}
const H = ({ children, link }: { children: ReactNode; link?: [string, string] }) => (
  <div className="mb-3 flex items-baseline justify-between px-4"><h2 className="text-lg font-semibold">{children}</h2>{link && <a href={href(link[1])} className="text-sm font-medium text-rust">{link[0]}</a>}</div>
);

function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  if (!open) return null;
  return (
    <div className="absolute inset-0 z-[60] flex items-end bg-charcoal/50" onClick={onClose} onKeyDown={(e) => e.key === "Escape" && onClose()}>
      <motion.div role="dialog" aria-modal aria-label={title} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} onClick={(e) => e.stopPropagation()} className="ios-sheet-pad max-h-[80%] w-full overflow-y-auto rounded-t-page bg-white p-5">
        <span aria-hidden className="mx-auto -mt-2 mb-3 block h-1 w-9 rounded-full bg-line" />
        <div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-semibold">{title}</h2><button autoFocus className="icon-btn" aria-label="Close" onClick={onClose}><X size={18} /></button></div>
        {children}
      </motion.div>
    </div>
  );
}

function Splash() {
  useEffect(() => { const t = setTimeout(() => to("onboard"), 2600); return () => clearTimeout(t); }, []);
  return (
    <button onClick={() => to("onboard")} aria-label="Continue to onboarding" className="relative block size-full bg-charcoal">
      <motion.div initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 0.4, scale: 1 }} transition={{ duration: 1.6 }} className="absolute inset-0"><Photo k="g-1" alt="" eager /></motion.div>
      <div className="relative flex size-full flex-col items-center justify-center gap-4">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}><Logo light className="text-5xl" /></motion.div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.4 }} className="text-sm font-medium text-white">Good food. Beautifully delivered.</motion.p>
      </div>
    </button>
  );
}

const SLIDES = [
  ["p-classic", "Cooked to order", "Every dish is made when you tap order, never held on a shelf."],
  ["i-butter", "Every craving, one kitchen family", "Grill house, forno, spice room and wok bar in one app."],
  ["g-2", "Track every turn", "Follow your meal from the pan to your door."],
];
function Onboard() {
  const [i, setI] = useState(0);
  const [k, t, d] = SLIDES[i];
  return (
    <div className="flex size-full flex-col">
      <div className="relative min-h-0 flex-1 overflow-hidden rounded-b-page">
        <motion.div key={k} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0"><Photo k={k} alt="" eager /></motion.div>
        <a href={href("login")} className="safe-top-btn absolute right-5 rounded-full bg-white px-3 py-2 text-sm font-medium text-charcoal">Skip</a>
      </div>
      <div className="ios-footer p-6">
        <div className="mb-4 flex gap-1.5">{SLIDES.map((s, n) => <button key={s[0]} aria-label={`Slide ${n + 1}`} aria-current={n === i} onClick={() => setI(n)} className="py-2"><span className={`block h-1.5 w-8 rounded-full ${n === i ? "bg-orange" : "bg-line"}`} /></button>)}</div>
        <div className="min-h-34"><h1 className="display text-3xl leading-tight">{t}</h1>
        <p className="mt-2 text-stone">{d}</p></div>
        <div className="mt-5 flex gap-2">
          {i < 2 && <button className="btn btn-ghost" onClick={() => setI(i + 1)}>Next</button>}
          <a href={href("login")} className="btn btn-primary flex-1">Get Started</a>
        </div>
      </div>
    </div>
  );
}

function MiniDish({ d }: { d: Dish }) {
  return (
    <div className="w-40 shrink-0">
      <a href={href(`dish/${d.id}`)} className="block">
        <div className="aspect-square overflow-hidden rounded-container"><Photo k={d.image} alt={d.name} /></div>
        <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-charcoal"><Veg veg={d.veg} /><span className="truncate">{d.name}</span></p>
      </a>
      <div className="mt-1.5 flex items-center justify-between"><span className="num text-sm font-semibold text-charcoal">{inr(d.price)}</span><QuickAdd d={d} /></div>
    </div>
  );
}
function QuickAdd({ d }: { d: Dish }) {
  const { add } = useStore();
  return <button disabled={d.available === false} aria-label={`Add ${d.name} to cart`} onClick={() => add(d.id)} className="grid size-9 place-items-center rounded-element bg-orange text-charcoal transition-colors hover:bg-amber disabled:opacity-40"><Plus size={18} /></button>;
}
function RowDish({ d }: { d: Dish }) {
  return (
    <div className="flex gap-3 py-4">
      <a href={href(`dish/${d.id}`)} className="min-w-0 flex-1">
        <Veg veg={d.veg} />
        <p className="mt-1 font-semibold text-charcoal">{d.name}</p>
        <p className="num mt-0.5 text-sm font-medium text-charcoal">{inr(d.price)}</p>
        <p className="mt-1 line-clamp-2 text-sm text-stone">{d.desc}</p>
      </a>
      <div className="relative w-28 shrink-0">
        <a href={href(`dish/${d.id}`)} aria-label={d.name} className="block size-28 overflow-hidden rounded-container"><Photo k={d.image} alt="" /></a>
        <div className="mt-[-18px] flex justify-center"><AddBtn d={d} label="Add" className="btn-primary btn-sm shadow-soft" /></div>
      </div>
    </div>
  );
}
function KitchenCard({ k, wide }: { k: Kitchen; wide?: boolean }) {
  return (
    <a href={href(`rest/${k.id}`)} className={wide ? "block" : "block w-60 shrink-0"}>
      <div className="relative aspect-[16/10] overflow-hidden rounded-container">
        <Photo k={k.image} alt={k.name} />
        {k.offer && <span className="absolute bottom-2 left-2 rounded-inner bg-orange px-2 py-1 text-xs font-semibold text-charcoal">{k.offer}</span>}
      </div>
      <div className="mt-2 flex items-center justify-between gap-2"><p className="truncate font-semibold text-charcoal">{k.name}</p><Rating n={k.rating} /></div>
      <p className="truncate text-sm text-stone">{k.cuisine.join(", ")}</p>
      <p className="mt-0.5 flex items-center gap-1 text-sm text-stone"><Clock size={14} />{k.eta} to {k.eta + 5} min</p>
    </a>
  );
}

function AppHome() {
  const { dishes, addresses, user, coupons, setCoupon, setToast, totals } = useStore();
  const [q, setQ] = useState("");
  const [loc, setLoc] = useState(0);
  const [sheet, setSheet] = useState(false);
  const [cat, setCat] = useState<string | null>(null);
  const a = addresses[loc] ?? addresses[0];
  const rec = dishes.filter((d) => (cat ? d.cat === cat : d.tag === "Popular")).slice(0, 5);
  const hits = dishes.filter((d) => d.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <div className="bg-warm px-4 pt-5 pb-4 md:pt-2">
        <div className="flex items-center justify-between gap-3">
          <button onClick={() => setSheet(true)} className="flex min-w-0 items-center gap-2 text-left" aria-label="Change delivery location">
            <MapPin size={20} className="shrink-0 text-rust" />
            <span className="min-w-0"><span className="flex items-center gap-1 font-semibold text-charcoal">{a?.label ?? "Choose location"}<ChevronDown size={16} /></span><span className="block truncate text-xs text-stone">{a?.line}</span></span>
          </button>
          <a href={href(user ? "profile" : "login")} aria-label="Profile">{user ? <Avatar name={user.name} size={40} /> : <span className="grid size-10 place-items-center rounded-full bg-white"><User size={18} /></span>}</a>
        </div>
        <div className="mt-4 [&_input]:bg-white"><SearchIn v={q} on={setQ} ph="Search for dishes" /></div>
      </div>
      {q ? (
        <div className="divide-y divide-line px-4">{hits.map((d) => <RowDish key={d.id} d={d} />)}{!hits.length && <p className="py-10 text-center text-sm text-stone">No dishes match “{q}”.</p>}</div>
      ) : (
        <div className="space-y-8 py-5">
          <a href={href("offers")} className="relative mx-4 flex h-36 overflow-hidden rounded-container bg-orange">
            <div className="relative z-10 flex w-3/5 flex-col justify-center p-4">
              <p className="display text-2xl leading-tight text-charcoal">Free delivery</p>
              <p className="mt-1 text-sm text-charcoal">On your first order with FIRSTBITE</p>
            </div>
            <div className="absolute inset-y-0 right-0 w-2/5"><Photo k="b-orange" alt="" /></div>
          </a>
          <section><H>Categories</H>
            <div className="no-bar flex gap-3 overflow-x-auto px-4">
              {CATEGORIES.map((c) => (
                <button key={c.name} aria-pressed={cat === c.name} onClick={() => setCat(cat === c.name ? null : c.name)} className="w-18 shrink-0 text-center">
                  <span className={`mx-auto block size-16 overflow-hidden rounded-full ${cat === c.name ? "ring-2 ring-orange ring-offset-2" : ""}`}><Photo k={c.image} alt="" /></span>
                  <span className={`mt-1.5 block text-xs leading-tight ${cat === c.name ? "font-semibold text-rust" : "text-ink"}`}>{c.name.replace("Indian Cuisine", "Indian")}</span>
                </button>
              ))}
            </div>
          </section>
          <section><H link={["See all", "list"]}>Popular restaurants</H><div className="no-bar flex gap-4 overflow-x-auto px-4">{KITCHENS.slice(0, 4).map((k) => <KitchenCard key={k.id} k={k} />)}</div></section>
          <section><H>Bestsellers</H><div className="no-bar flex gap-4 overflow-x-auto px-4">{dishes.filter((d) => d.tag === "Bestseller").map((d) => <MiniDish key={d.id} d={d} />)}</div></section>
          <section><H>{cat ? `${cat} for you` : "Recommended for you"}</H><div className="divide-y divide-line px-4">{rec.map((d) => <RowDish key={d.id} d={d} />)}</div></section>
          <section><H link={["All offers", "offers"]}>Special offers</H>
            <div className="no-bar flex gap-3 overflow-x-auto px-4">
              {coupons.filter((c) => c.active).map((c) => (
                <button key={c.code} onClick={() => { setCoupon(c.code); setToast(`${c.code} applied to your cart`); }} className="w-52 shrink-0 rounded-container border border-dashed border-orange bg-peach p-4 text-left">
                  <span className="block font-semibold text-rust">{c.code}</span><span className="mt-1 block text-sm text-ink">{c.title}</span>
                </button>
              ))}
            </div>
          </section>
          {totals.count > 0 && <div className="h-12" />}
        </div>
      )}
      <Sheet open={sheet} onClose={() => setSheet(false)} title="Deliver to">
        {addresses.map((x, i) => (
          <button key={x.id} onClick={() => { setLoc(i); setSheet(false); }} className={`mb-2 flex w-full gap-3 rounded-element border p-3 text-left ${i === loc ? "border-orange bg-peach" : "border-line"}`}>
            <MapPin size={18} className="mt-0.5 shrink-0 text-stone" /><span><b className="font-medium text-charcoal">{x.label}</b><span className="block text-sm text-stone">{x.line}</span></span>
          </button>
        ))}
      </Sheet>
    </>
  );
}

function List() {
  const [q, setQ] = useState("");
  const [cui, setCui] = useState("All");
  const [sort, setSort] = useState("Relevance");
  const [top, setTop] = useState(false);
  const [fast, setFast] = useState(false);
  const [deal, setDeal] = useState(false);
  const [sheet, setSheet] = useState(false);
  const cuisines = ["All", ...new Set(KITCHENS.flatMap((k) => k.cuisine))];
  const l = KITCHENS.filter((k) => (cui === "All" || k.cuisine.includes(cui as never)) && (!top || k.rating >= 4.7) && (!fast || k.eta <= 25) && (!deal || k.offer) && (k.name + k.tagline).toLowerCase().includes(q.toLowerCase()));
  if (sort === "Rating") l.sort((a, b) => b.rating - a.rating);
  if (sort === "Delivery time") l.sort((a, b) => a.eta - b.eta);
  return (
    <>
      <Bar title="Restaurants" right={<button className="icon-btn" aria-label="Sort and filter" onClick={() => setSheet(true)}><SlidersHorizontal size={20} strokeWidth={1.5} /></button>} />
      <div className="space-y-3 p-4">
        <SearchIn v={q} on={setQ} ph="Search restaurants" />
        <div className="no-bar -mx-4 flex gap-2 overflow-x-auto px-4">{cuisines.map((c) => <button key={c} className="chip" aria-pressed={cui === c} onClick={() => setCui(c)}>{c}</button>)}</div>
        <div className="no-bar -mx-4 flex gap-2 overflow-x-auto px-4">
          <button className="chip" aria-pressed={top} onClick={() => setTop(!top)}>Rated 4.7+</button>
          <button className="chip" aria-pressed={fast} onClick={() => setFast(!fast)}>Under 25 min</button>
          <button className="chip" aria-pressed={deal} onClick={() => setDeal(!deal)}>Offers</button>
        </div>
      </div>
      <p className="px-4 text-sm text-stone">{l.length} restaurants, sorted by {sort.toLowerCase()}</p>
      <div className="space-y-6 p-4">{l.map((k) => <KitchenCard key={k.id} k={k} wide />)}{!l.length && <button className="btn btn-ghost w-full" onClick={() => { setQ(""); setCui("All"); setTop(false); setFast(false); setDeal(false); }}>Clear filters</button>}</div>
      <Sheet open={sheet} onClose={() => setSheet(false)} title="Sort by">
        {["Relevance", "Rating", "Delivery time"].map((s) => <label key={s} className="flex min-h-12 items-center justify-between border-b border-line">{s}<input type="radio" name="sort" className="size-4" checked={sort === s} onChange={() => setSort(s)} /></label>)}
        <button className="btn btn-primary mt-5 w-full" onClick={() => setSheet(false)}>Show results</button>
      </Sheet>
    </>
  );
}

function Rest({ id }: { id: string }) {
  const k = KITCHENS.find((x) => x.id === id) ?? KITCHENS[0];
  const { dishes } = useStore();
  const [c, setC] = useState<string>(k.cuisine[0]);
  const [q, setQ] = useState("");
  const menu = dishes.filter((d) => k.cuisine.includes(d.cat) && (q ? d.name.toLowerCase().includes(q.toLowerCase()) : d.cat === c));
  return (
    <>
      <div className="bleed-hero relative" style={{ "--hero-h": "240px" } as CSSProperties}>
        <Photo k={k.image} alt={k.name} eager />
        <a href={href("list")} aria-label="Back" className="icon-btn safe-top-btn absolute left-4 z-50 rounded-full bg-white shadow-soft"><ChevronLeft size={22} strokeWidth={1.75} /></a>
      </div>
      <div className="relative -mt-5 rounded-t-page bg-white p-4">
        <div className="flex items-start justify-between gap-3">
          <h1 className="display text-2xl">{k.name}</h1>
          <span className="rounded-element bg-leaf-soft px-2 py-1"><Rating n={k.rating} /></span>
        </div>
        <p className="mt-1 text-sm text-stone">{k.tagline}</p>
        <div className="mt-3 flex flex-wrap gap-2 text-sm"><Badge><Clock size={12} />{k.eta} min</Badge>{k.cuisine.map((x) => <Badge key={x}>{x}</Badge>)}</div>
        {k.offer && <p className="mt-3 flex items-center gap-2 rounded-element bg-peach p-3 text-sm font-medium text-rust"><Tag size={16} />{k.offer} on this menu</p>}
        <div className="mt-4"><SearchIn v={q} on={setQ} ph="Search this menu" /></div>
      </div>
      {!q && <div className="no-bar phone-sticky sticky z-10 flex gap-2 overflow-x-auto border-b border-line bg-white px-4 py-2" role="tablist" aria-label="Menu categories">
        {k.cuisine.map((x) => <button key={x} role="tab" className="chip" aria-selected={c === x} onClick={() => setC(x)}>{x}</button>)}
      </div>}
      <div className="divide-y divide-line px-4 pb-12">{menu.map((d) => <RowDish key={d.id} d={d} />)}{!menu.length && <p className="py-8 text-center text-sm text-stone">No dishes found on this menu.</p>}</div>
    </>
  );
}

function DishS({ id }: { id: string }) {
  const { dish } = useStore();
  const d = dish(id) ?? dish("truffle")!;
  return (
    <>
      <div className="bleed-hero relative" style={{ "--hero-h": "320px" } as CSSProperties}>
        <Photo k={d.image} alt={d.name} eager />
        <button onClick={() => history.length > 1 ? history.back() : to("home")} aria-label="Back" className="icon-btn safe-top-btn absolute left-4 z-50 rounded-full bg-white shadow-soft"><ChevronLeft size={22} strokeWidth={1.75} /></button>
        <WishBtn d={d} className="safe-top-btn absolute right-4 z-50 rounded-full" />
      </div>
      <div className="relative -mt-5 rounded-t-page bg-white px-4 pt-5">
        <h1 className="display text-2xl">{d.name}</h1>
        <div className="mt-2 flex items-center gap-3"><Veg veg={d.veg} label /><Rating n={d.rating} /><span className="num ml-auto font-semibold text-charcoal">{inr(d.price)}</span></div>
        <p className="mt-3 text-sm">{d.desc}</p>
        <h2 className="mt-5 font-semibold">Ingredients</h2>
        <div className="mt-2 flex flex-wrap gap-1.5">{d.ingredients.map((x) => <Badge key={x}>{x}</Badge>)}</div>
        <div className="mt-6"><Customize d={d} compact onDone={() => { to("cart"); }} /></div>
      </div>
    </>
  );
}

const ToneCtx = createContext<(t: Mode | null) => void>(() => {});
type Mode = "plain" | "warm" | "photo" | "splash" | "map";
function useTone(t: Mode | null) { const set = useContext(ToneCtx); useLayoutEffect(() => { set(t); return () => set(null); }, [t, set]); }

function NoCart() {
  return <div className="flex flex-1 flex-col items-center justify-center p-10 text-center"><ShoppingBag size={32} strokeWidth={1.25} className="mx-auto text-stone" /><p className="mt-3 font-medium text-charcoal">Your cart is empty</p><a href={href("home")} className="btn btn-primary mt-4">Find food</a></div>;
}
function CartS() {
  const { cart, totals } = useStore();
  return (
    <div className="flex min-h-full flex-col">
      <Bar title="Cart" />
      {!cart.length ? <NoCart /> : (<>
        <div className="px-4"><CartLines /></div>
        <div className="px-4 pt-2"><a href={href("home")} className="inline-flex items-center gap-1 text-sm font-medium text-rust"><Plus size={16} />Add more items</a></div>
        <div className="m-4"><h2 className="mb-2 font-semibold">Coupon</h2><CouponBox /></div>
        <div className="mx-4 mb-6 rounded-container bg-mist p-4"><h2 className="mb-2 font-semibold">Price details</h2><Bill /></div>
        <div className="ios-footer sticky bottom-0 mt-auto border-t border-line bg-white p-4"><a href={href("checkout")} className="btn btn-primary w-full">Checkout for {inr(totals.total)}</a></div>
      </>)}
    </div>
  );
}

function CheckS() {
  const { cart, totals, addresses, setAddresses, placeOrder, user } = useStore();
  const [ai, setAi] = useState(0);
  const [notes, setNotes] = useState<string[]>([]);
  const [pay, setPay] = useState("UPI");
  const [done, setDone] = useState<Order | null>(null);
  useTone(done ? "plain" : null);
  const [addN, setAddN] = useState(false);
  if (done) return (
    <div className="flex size-full flex-col items-center justify-center p-6 text-center">
      <motion.span initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="grid size-20 place-items-center rounded-full bg-orange text-charcoal"><Check size={40} /></motion.span>

      <h1 className="display mt-6 text-3xl">Order confirmed</h1>
      <p className="num mt-2 text-stone">{done.id} for {inr(done.total)}</p>
      <p className="mt-1 text-xs text-stone">Demo order. No payment was taken.</p>
      <a href={href(`track/${done.id}`)} className="btn btn-primary mt-8 w-full">Track order</a>
      <a href={href("home")} className="btn btn-ghost mt-2 w-full">Back to home</a>
    </div>
  );
  if (!cart.length) return <div className="flex h-full flex-col"><Bar title="Checkout" back="cart" /><NoCart /></div>;
  return (
    <div className="flex min-h-full flex-col">
      <Bar title="Checkout" back="cart" />
      <div className="space-y-6 p-4">
        <section>
          <h2 className="mb-2 font-semibold">Delivery address</h2>
          {addresses.map((a, i) => (
            <label key={a.id} className={`mb-2 flex cursor-pointer gap-3 rounded-element border p-3 ${i === ai ? "border-orange bg-peach" : "border-line"}`}>
              <input type="radio" name="addr" className="mt-1" checked={i === ai} onChange={() => setAi(i)} />
              <span className="text-sm"><b className="font-medium text-charcoal">{a.label}</b><span className="block text-stone">{a.line}</span></span>
            </label>
          ))}
          {addN ? <AddrForm onSave={(a) => { setAddresses([...addresses, a]); setAi(addresses.length); setAddN(false); }} /> : <button className="text-sm font-medium text-rust" onClick={() => setAddN(true)}>+ Add new address</button>}
        </section>
        <section>
          <h2 className="mb-2 font-semibold">Delivery instructions</h2>
          <div className="flex flex-wrap gap-2">{["Leave at door", "Avoid calling", "Leave with guard", "No bell"].map((n) => <button key={n} className="chip" aria-pressed={notes.includes(n)} onClick={() => setNotes(notes.includes(n) ? notes.filter((x) => x !== n) : [...notes, n])}>{n}</button>)}</div>
        </section>
        <section><h2 className="mb-2 font-semibold">Payment</h2><PayPicker value={pay} onChange={setPay} /></section>
        <section className="rounded-container bg-mist p-4"><Bill /></section>
      </div>
      <div className="ios-footer sticky bottom-0 mt-auto border-t border-line bg-white p-4">
        <button className="btn btn-primary w-full" disabled={!addresses[ai]} onClick={() => setDone(placeOrder({ name: user?.name ?? "Guest", phone: user?.phone ?? "", address: addresses[ai].line, note: notes.join(", "), pay }))}>Place order for {inr(totals.total)}</button>
      </div>
    </div>
  );
}

function AddrForm({ onSave }: { onSave: (a: { id: string; label: string; line: string }) => void }) {
  const [label, setL] = useState(""); const [line, setLine] = useState("");
  return (
    <form className="mt-2 space-y-2" onSubmit={(e) => { e.preventDefault(); onSave({ id: String(Date.now()), label, line }); }}>
      <input required className="field" aria-label="Label" placeholder="Label, like Gym" value={label} onChange={(e) => setL(e.target.value)} />
      <input required minLength={8} className="field" aria-label="Address" placeholder="Full address" value={line} onChange={(e) => setLine(e.target.value)} />
      <button className="btn btn-dark btn-sm">Save address</button>
    </form>
  );
}

function TrackS({ id }: { id?: string }) {
  const { orders } = useStore();
  const o = (id && orders.find((x) => x.id === id)) || orders[0];
  useTone(o ? "map" : "plain");
  if (!o) return <><Bar title="Order tracking" /><div className="p-10 text-center"><p className="font-medium text-charcoal">No active order</p><p className="mt-1 text-sm text-stone">Place an order to follow it here.</p><a href={href("home")} className="btn btn-primary mt-4">Order now</a></div></>;
  return (
    <>
      <div className="relative">
        <TrackMap stage={o.stage} className="h-[calc(300px+var(--safe-top))]" />
      </div>
      <div className="space-y-5 p-4">
        <div className="flex items-center gap-2">
          <a href={href("home")} className="icon-btn -ml-2" aria-label="Back"><ChevronLeft size={24} strokeWidth={1.75} /></a>
          <div><h1 className="text-xl font-semibold">{o.stage < 4 ? `Arriving in ${etaFor(o.stage)} min` : "Delivered"}</h1><p className="text-sm text-stone">{STAGES[o.stage]}</p></div>
        </div>
        <SimControls order={o} />
        <div className="border-y border-line py-4"><Rider order={o} /></div>
        <Timeline stage={o.stage} />
        <details className="rounded-container bg-mist p-4">
          <summary className="cursor-pointer font-semibold text-charcoal">Order details</summary>
          <div className="mt-3 space-y-3"><OrderItems o={o} /><AddressLine text={o.address} /><p className="num flex justify-between font-semibold text-charcoal"><span>{o.id}</span><span>{inr(o.total)}</span></p></div>
        </details>
      </div>
    </>
  );
}

function Profile() {
  const s = useStore();
  const [open, setOpen] = useState<string | null>(null);
  const [form, setForm] = useState(s.user ?? { name: "Guest Diner", phone: "9876543210", email: "diner@example.com" });
  const [prefs, setPrefs] = useState({ push: true, mail: false, veg: false });
  const [adding, setAdding] = useState(false);
  const [faq, setFaq] = useState<number | null>(null);
  useTone(open ? "plain" : "warm");
  const rows: [string, typeof User, string][] = [
    ["Personal details", User, "Edit name and email"], ["Saved addresses", MapPin, `${s.addresses.length} saved`], ["Order history", Receipt, `${s.orders.length} orders`],
    ["Wishlist", Heart, `${s.wish.length} dishes`], ["Payment methods", Wallet, "3 methods"], ["Support", LifeBuoy, "Help with an order"], ["Settings", Settings, "Notifications"],
  ];
  if (open) return (
    <>
      <div className="sticky top-0 z-20 grid h-13 grid-cols-[40px_1fr_40px] items-center gap-2 border-b border-line bg-white px-2 md:h-11"><button className="icon-btn rounded-full" aria-label="Back to profile" onClick={() => setOpen(null)}><ChevronLeft size={24} strokeWidth={1.75} /></button><h1 className="truncate text-center text-base font-semibold">{open}</h1></div>
      <div className="space-y-3 p-4">
        {open === "Personal details" && (
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); s.setUser(form); s.setToast("Profile saved"); setOpen(null); }}>
            <Field label="Name"><input required className="field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
            <Field label="Mobile"><input className="field" inputMode="numeric" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></Field>
            <Field label="Email"><input className="field" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Field>
            <button className="btn btn-primary w-full">Save</button>
          </form>
        )}
        {open === "Saved addresses" && (<>
          {s.addresses.map((a) => <div key={a.id} className="flex gap-3 rounded-element border border-line p-3"><div className="flex-1 text-sm"><b className="font-medium text-charcoal">{a.label}</b><p className="text-stone">{a.line}</p></div><button className="icon-btn" aria-label={`Delete ${a.label}`} onClick={() => s.setAddresses(s.addresses.filter((x) => x.id !== a.id))}><Trash2 size={16} /></button></div>)}
          {adding ? <AddrForm onSave={(a) => { s.setAddresses([...s.addresses, a]); setAdding(false); }} /> : <button className="btn btn-ghost w-full" onClick={() => setAdding(true)}>Add address</button>}
        </>)}
        {open === "Order history" && (s.orders.length ? s.orders.map((o) => <a key={o.id} href={href(`track/${o.id}`)} className="flex items-center justify-between rounded-element border border-line p-3 text-sm"><span><b className="num block font-medium text-charcoal">{o.id}</b><span className="text-stone">{STAGES[o.stage]}</span></span><span className="num font-medium">{inr(o.total)}</span></a>) : <p className="text-sm text-stone">No orders yet.</p>)}
        {open === "Wishlist" && (s.wish.length ? <div className="divide-y divide-line">{s.wish.map((w) => s.dish(w) && <RowDish key={w} d={s.dish(w)!} />)}</div> : <p className="text-sm text-stone">No saved dishes yet.</p>)}
        {open === "Payment methods" && PAYS.map(({ id, note }) => <div key={id} className="flex items-center gap-3 rounded-element border border-line p-3 text-sm"><CreditCard size={18} className="text-stone" /><div><b className="font-medium text-charcoal">{id}</b><p className="text-stone">{note}</p></div></div>)}
        {open === "Support" && ["Where is my order?", "An item was missing", "How do refunds work?"].map((q, i) => (
          <div key={q} className="border-b border-line"><button className="flex min-h-12 w-full items-center justify-between text-left font-medium text-charcoal" aria-expanded={faq === i} onClick={() => setFaq(faq === i ? null : i)}>{q}<ChevronDown size={16} className={faq === i ? "rotate-180" : ""} /></button>
            {faq === i && <p className="pb-3 text-sm text-stone">{["Open Order history and select your order to see its live status.", "Contact support from your order and we will send the item or refund it.", "Approved refunds return to the original payment method."][i]}</p>}</div>))}
        {open === "Settings" && ([["push", "Order notifications"], ["mail", "Email offers"], ["veg", "Prefer vegetarian"]] as const).map(([k, l]) => <div key={k} className="flex min-h-12 items-center justify-between border-b border-line"><span>{l}</span><Toggle label={l} on={prefs[k]} onChange={(v) => setPrefs({ ...prefs, [k]: v })} /></div>)}
      </div>
    </>
  );
  const u = s.user ?? form;
  return (
    <>
      <div className="flex items-center gap-4 bg-warm p-5 md:pt-3">
        <Avatar name={u.name} size={60} dark />
        <div className="min-w-0"><h1 className="truncate text-xl font-semibold">{u.name}</h1><p className="truncate text-sm text-stone">{u.email || `+91 ${u.phone}`}</p></div>
      </div>
      <a href={href("offers")} className="m-4 flex items-center gap-3 rounded-container bg-peach p-4"><Gift className="text-rust" size={20} /><span className="flex-1 text-sm"><b className="block font-semibold text-charcoal">Savora Rewards</b>{points(s.orders)} points</span><ChevronRight size={18} /></a>
      <ul className="px-4">{rows.map(([l, I, n]) => (
        <li key={l} className="border-b border-line"><button onClick={() => setOpen(l)} className="flex min-h-14 w-full items-center gap-3 text-left"><I size={20} strokeWidth={1.5} className="text-stone" /><span className="flex-1"><span className="block font-medium text-charcoal">{l}</span><span className="block text-xs text-stone">{n}</span></span><ChevronRight size={16} className="text-stone" /></button></li>
      ))}</ul>
      <div className="p-4"><button className="btn btn-ghost w-full" onClick={() => { s.setUser(null); to("login"); }}>{s.user ? "Sign out" : "Sign in"}</button></div>
    </>
  );
}
const points = (o: Order[]) => 840 + o.reduce((a, x) => a + Math.round(x.total / 10), 0);

function Offers() {
  const { coupons, orders, setCoupon, setToast } = useStore();
  const p = points(orders);
  const [copied, setCopied] = useState(false);
  const next = Math.ceil((p + 1) / 1000) * 1000;
  return (
    <>
      <Bar title="Offers and rewards" />
      <div className="space-y-6 p-4">
        <section className="on-dark rounded-container bg-charcoal p-5 text-white">
          <h2 className="text-sm font-medium text-fog">Loyalty points</h2>
          <p className="display num mt-1 text-4xl">{p.toLocaleString("en-IN")}</p>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/15"><div className="h-full origin-left rounded-full bg-orange" style={{ transform: `scaleX(${(p % 1000) / 1000})` }} /></div>
          <p className="num mt-2 text-sm text-fog">{next - p} points to the next ₹100 reward</p>
        </section>
        <section>
          <h2 className="mb-3 font-semibold">Coupons</h2>
          <div className="space-y-3">{coupons.filter((c) => c.active).map((c) => (
            <div key={c.code} className="flex items-center gap-3 rounded-container border border-dashed border-amber p-4">
              <div className="flex-1"><p className="font-semibold text-rust">{c.code}</p><p className="text-sm text-stone">{c.title}</p></div>
              <button className="btn btn-ghost btn-sm" onClick={() => { setCoupon(c.code); setToast(`${c.code} applied`); }}>Apply</button>
            </div>
          ))}</div>
        </section>
        <section className="rounded-container bg-peach p-5">
          <h2 className="display text-2xl">Invite a friend</h2>
          <p className="mt-1 text-sm">You both get ₹150 off after their first order.</p>
          <div className="mt-4 flex items-center justify-between rounded-element border border-dashed border-rust bg-white px-3 py-2"><span className="font-semibold text-charcoal">SAVORA-FRIEND</span>
            <button className="icon-btn size-9" aria-label="Copy referral code" onClick={() => { navigator.clipboard?.writeText("SAVORA-FRIEND").catch(() => {}); setCopied(true); }}>{copied ? <Check size={16} /> : <Copy size={16} />}</button></div>
          <button className="btn btn-primary mt-3 w-full" onClick={() => { const t = "Join me on Savora with code SAVORA-FRIEND"; if (navigator.share) navigator.share({ text: t }).catch(() => {}); else { navigator.clipboard?.writeText(t).catch(() => {}); setToast("Invite copied"); } }}><Share2 size={16} />Share invite</button>
        </section>
      </div>
    </>
  );
}

const TABS = [["home", "Home", House], ["list", "Explore", Store], ["offers", "Offers", Tag], ["cart", "Cart", ShoppingBag], ["profile", "Profile", User]] as const;

const BASE_TONE: Record<string, Mode> = { splash: "splash", onboard: "photo", login: "photo", home: "warm", rest: "photo", dish: "photo", profile: "warm" };

function useFit(actual: boolean) {
  const [fit, setFit] = useState(1);
  useLayoutEffect(() => {
    const measure = () => {
      const h = window.innerHeight - 45 - 40;
      const w = window.innerWidth - (window.innerWidth >= 1024 ? 300 : 250) - 80;
      setFit(Math.max(0.5, Math.min(1, h / IPHONE_H, w / IPHONE_W)));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  return actual ? 1 : fit;
}

export default function MobileApp({ screen, id }: { screen: string; id?: string }) {
  const { totals } = useStore();
  const [override, setOverride] = useState<Mode | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [actual, setActual] = useState(false);
  const [finish, setFinish] = useState<Finish>("orange");
  const scale = useFit(actual);
  const scroller = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => { scroller.current?.scrollTo(0, 0); setScrolled(false); setSheet(false); }, [screen, id]);
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const mo = new MutationObserver(() => setSheet(!!el.querySelector("[role=dialog]")));
    mo.observe(el, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, []);

  const S: Record<string, ReactNode> = {
    splash: <Splash />, onboard: <Onboard />,
    login: (
      <div className="flex min-h-full flex-col md:min-h-[922px]">
        <div className="relative h-48 overflow-hidden bg-warm md:h-auto md:min-h-48 md:flex-1"><div className="absolute inset-0"><Photo k="table" alt="" eager /></div></div>
        <div className="relative -mt-6 shrink-0 rounded-t-page bg-white p-6 md:pb-2"><Logo className="text-2xl" /><div className="mt-8"><LoginFlow onDone={() => to("home")} title="Log in or sign up" /></div><a href={href("home")} className="mt-6 block text-center text-sm font-medium text-stone underline">Continue as guest</a></div>
      </div>
    ),
    home: <AppHome />, list: <List />, rest: <Rest id={id ?? "grill"} />, dish: <DishS id={id ?? "truffle"} />, cart: <CartS />, checkout: <CheckS />, track: <TrackS id={id} />, profile: <Profile />, offers: <Offers />,
  };
  const tabbed = TABS.some((t) => t[0] === screen);
  const mode: Mode = override ?? BASE_TONE[screen] ?? "plain";
  const bleed = mode === "photo" || mode === "splash" || mode === "map";

  let tone: StatusTone;
  if (mode === "splash") tone = { light: true, lightHome: true };
  else if (mode === "photo") tone = scrolled ? { bg: "var(--color-white)" } : { light: true, scrim: true };
  else if (mode === "map") tone = { bg: scrolled ? "var(--color-white)" : undefined };
  else if (mode === "warm") tone = { bg: scrolled ? "var(--color-white)" : "var(--color-warm)" };
  else tone = { bg: "var(--color-white)" };
  if (sheet) tone = { light: true };

  const full = ["splash", "onboard", "cart", "checkout"].includes(screen);
  return (
    <ToneCtx.Provider value={setOverride}>
      <div className="bg-white md:min-h-[calc(100dvh-45px)] md:bg-mist md:py-5">
        <div className="flex flex-col items-center md:flex-row md:items-start md:justify-center md:gap-10 md:px-6 lg:gap-16">
          <div className="hidden w-48 shrink-0 md:sticky md:top-5 md:block lg:w-56">
            <nav aria-label="App screens">
              <h2 className="mb-3 text-sm font-semibold">Mobile app screens</h2>
              <ol className="space-y-0.5">{SCREENS.map(([s, l], i) => { const on = s.split("/")[0] === screen; return (
                <li key={s}><a href={href(s)} aria-current={on ? "page" : undefined} className={`flex gap-3 rounded-element px-3 py-1.5 text-sm ${on ? "bg-white font-semibold text-rust shadow-soft" : "text-ink hover:bg-white/70"}`}><span className="num w-5 text-stone">{i + 1}</span>{l}</a></li>); })}</ol>
            </nav>
            <div className="mt-5 border-t border-line pt-4 text-sm">
              <p className="font-semibold text-charcoal">iPhone 17 Pro Max</p>
              <p className="num text-xs text-stone">440 × 956 pt, shown at {Math.round(scale * 100)}%</p>
              <div className="mt-3 flex gap-2" role="group" aria-label="Finish">
                {FINISHES.map(([k, l, c]) => <button key={k} type="button" title={l} aria-label={l} aria-pressed={finish === k} onClick={() => setFinish(k)} className={`size-7 rounded-full border-2 border-white ${finish === k ? "ring-2 ring-charcoal" : "ring-1 ring-line"}`} style={{ background: c }} />)}
              </div>
              <div className="mt-3 flex gap-1 rounded-element bg-white p-1" role="group" aria-label="Zoom">
                {([[false, "Fit"], [true, "100%"]] as const).map(([v, l]) => <button key={l} type="button" aria-pressed={actual === v} onClick={() => setActual(v)} className={`h-8 flex-1 rounded-inner text-xs font-medium ${actual === v ? "bg-charcoal text-white" : "text-ink hover:bg-mist"}`}>{l}</button>)}
              </div>
            </div>
          </div>
          <IPhone tone={tone} scale={scale} finish={finish}>
            <div ref={scroller} id="phone-scroll" onScroll={(e) => setScrolled(e.currentTarget.scrollTop > (bleed ? 180 : 40))} className={`no-bar min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain ${bleed ? "" : "ios-flow"}`}>
              <motion.div key={screen + id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }} className={`${full ? "h-full" : "min-h-full"} ${!tabbed && ["login", "track", "rest"].includes(screen) && !(screen === "rest" && totals.count) ? "ios-content-end" : ""}`}>{S[screen] ?? <AppHome />}</motion.div>
            </div>
            {(screen === "home" || screen === "list" || screen === "rest") && totals.count > 0 && (
              <div className={`bg-white px-3 pt-1.5 ${tabbed ? "pb-1.5" : "ios-footer pb-2"}`}>
                <a href={href("cart")} className="on-dark flex items-center justify-between rounded-container bg-charcoal px-4 py-3 text-sm text-white shadow-lift"><span className="num">{totals.count} {totals.count === 1 ? "item" : "items"}, {inr(totals.subtotal)}</span><span className="font-semibold text-amber">View cart</span></a>
              </div>
            )}
            {tabbed && (
              <nav aria-label="App" className="grid grid-cols-5 border-t border-line bg-white md:pb-6">
                {TABS.map(([k, l, I]) => <a key={k} href={href(k)} aria-current={screen === k ? "page" : undefined} className={`relative flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium md:h-14 ${screen === k ? "text-rust" : "text-stone"}`}><I size={21} strokeWidth={screen === k ? 2.25 : 1.5} />{l}{k === "cart" && totals.count > 0 && <span className="num absolute top-1 left-1/2 ml-1 grid h-4 min-w-4 place-items-center rounded-full bg-orange px-1 text-[11px] text-charcoal">{totals.count}</span>}</a>)}
              </nav>
            )}
          </IPhone>
        </div>
      </div>
    </ToneCtx.Provider>
  );
}
