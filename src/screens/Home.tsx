"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { BadgeCheck, Bike, ChefHat, ChevronLeft, ChevronRight, Leaf, ShieldCheck } from "lucide-react";
import { CATEGORIES, inr, SIGNATURE, type Dish } from "@/lib/data";
import { useStore } from "@/lib/store";
import { AddBtn, Avatar, Leader, Modal, Photo, SectionHead, Stars, Veg, WishBtn } from "@/components/ui";

const rise = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 } };

function Hero() {
  const { dish } = useStore();
  const d = dish("stack")!;
  return (
    <section className="bg-warm">
      <div className="mx-auto grid max-w-[1760px] lg:h-[calc(100svh-108px)] lg:min-h-[600px] lg:max-h-[860px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
        <motion.div {...rise} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="relative z-10 flex flex-col justify-center px-4 pt-10 pb-10 sm:px-6 lg:pr-10 lg:pl-[max(2.5rem,calc((100%*2.08-1360px)/2+2.5rem))]">
          <h1 className="display text-hero">EVERY BITE TELLS A DELICIOUS STORY.</h1>
          <p className="mt-6 max-w-[44ch] text-lg text-ink">Discover extraordinary flavours, handcrafted dishes and unforgettable dining experiences.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#/menu" className="btn btn-primary min-h-12 px-6">Order Online</a>
            <a href="#/menu?view=browse" className="btn btn-ghost min-h-12 px-6">Explore Our Menu</a>
          </div>
          <div className="mt-10 hidden w-fit border-t border-charcoal/15 pt-5 lg:block">
            <p className="text-sm font-medium text-rust">Good food. Beautifully delivered.</p>
          </div>
        </motion.div>
        <div className="relative mx-4 mb-6 sm:mx-6 lg:m-0">
          <div className="relative h-[380px] overflow-hidden rounded-container bg-charcoal sm:h-[520px] lg:h-full lg:rounded-none">
            <Photo k="hero" eager alt="Savora Fire Stack, a double cheeseburger with melted cheddar and a fried egg" />
            <span aria-hidden className="display pointer-events-none absolute top-4 left-5 text-xl text-amber sm:top-6 sm:left-8 sm:text-3xl">Signature</span>
          </div>
          <motion.aside initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Featured dish" className="relative mx-3 -mt-24 rounded-container bg-white p-5 shadow-lift sm:absolute sm:right-4 sm:bottom-4 sm:m-0 sm:w-72 lg:right-auto lg:bottom-10 lg:-left-12 lg:w-80">
            <div className="flex items-start justify-between gap-3">
              <a href="#/dish/stack" className="display text-xl text-charcoal hover:text-rust">{d.name}</a>
              <WishBtn d={d} className="-m-1 size-9 shrink-0 shadow-none" />
            </div>
            <dl className="mt-3 space-y-1.5 text-sm">
              <div className="ticket-rule flex justify-between pb-1.5"><dt className="text-stone">Prep time</dt><dd className="num text-charcoal">{d.time} min</dd></div>
              <div className="flex justify-between"><dt className="text-stone">Price</dt><dd className="num font-semibold text-charcoal">{inr(d.price)}</dd></div>
            </dl>
            <AddBtn d={d} className="btn-dark btn-sm mt-4 w-full" />
          </motion.aside>
        </div>
      </div>
    </section>
  );
}

function SignatureDish({ d, ratio, big }: { d: Dish; ratio: string; big?: boolean }) {
  return (
    <article className="group">
      <div className={`relative overflow-hidden ${ratio}`}>
        <a href={`#/dish/${d.id}`} aria-label={`View ${d.name}`} className="block size-full"><Photo k={d.image} alt={d.name} /></a>
        <WishBtn d={d} className="absolute top-3 right-3" />
      </div>
      <div className="mt-4">
        <Leader name={<a href={`#/dish/${d.id}`} className={`display ${big ? "text-3xl" : "text-2xl"} hover:text-rust`}>{d.name}</a>} price={d.price} />
        <p className="mt-2 max-w-[52ch] text-sm text-stone">{d.desc}</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <Veg veg={d.veg} label />
          <AddBtn d={d} />
        </div>
      </div>
    </article>
  );
}

function Signature() {
  const { dish } = useStore();
  const s = SIGNATURE.map((id) => dish(id)!);
  return (
    <section className="wrap py-20 lg:py-32">
      <SectionHead title="Signature dishes" text="Six plates the kitchen is known for, each built to order." action={<a href="#/menu" className="link-u font-medium text-charcoal">See the full menu</a>} />
      <div className="grid gap-x-8 gap-y-14 md:grid-cols-12">
        <div className="md:col-span-7"><SignatureDish d={s[0]} ratio="aspect-[4/3]" big /></div>
        <div className="md:col-span-5 md:pt-16"><SignatureDish d={s[1]} ratio="aspect-square" /></div>
        <div className="md:col-span-4"><SignatureDish d={s[2]} ratio="aspect-[3/4]" /></div>
        <div className="md:col-span-4 md:pt-12"><SignatureDish d={s[3]} ratio="aspect-[4/5]" /></div>
        <div className="md:col-span-4"><SignatureDish d={s[4]} ratio="aspect-[3/4]" /></div>
        <div className="md:col-span-12">
          <article className="grid items-center gap-8 border-y border-line py-10 md:grid-cols-12">
            <div className="relative aspect-[4/3] overflow-hidden md:col-span-6">
              <a href="#/dish/lava" aria-label={`View ${s[5].name}`} className="block size-full"><Photo k={s[5].image} alt={s[5].name} /></a>
              <WishBtn d={s[5]} className="absolute top-3 right-3" />
            </div>
            <div className="md:col-span-5 md:col-start-8">
              <h3 className="display text-4xl lg:text-5xl">{s[5].name}</h3>
              <p className="mt-4 max-w-[40ch] text-lg text-stone">{s[5].desc}</p>
              <p className="display num mt-6 text-3xl text-charcoal">{inr(s[5].price)}</p>
              <div className="mt-6 flex flex-wrap items-center gap-5"><AddBtn d={s[5]} className="btn-primary" /><Veg veg={s[5].veg} label /></div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Categories() {
  const [i, setI] = useState(0);
  const { dishes } = useStore();
  const c = CATEGORIES[i];
  const count = dishes.filter((d) => d.cat === c.name).length;
  return (
    <section className="bg-warm py-20 lg:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <h2 className="display text-section">Browse the kitchen</h2>
          <div role="tablist" aria-label="Food categories" aria-orientation="vertical" className="mt-8 grid grid-cols-2 border-t border-charcoal/15 sm:grid-cols-4 lg:grid-cols-1">
            {CATEGORIES.map((k, n) => (
              <button key={k.name} role="tab" aria-selected={n === i} aria-controls="cat-panel" onClick={() => setI(n)} onMouseEnter={() => setI(n)} onFocus={() => setI(n)}
                onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); const m = (n + (e.key === "ArrowDown" ? 1 : 7)) % 8; setI(m); (e.currentTarget.parentElement!.children[m] as HTMLElement).focus(); } }}
                className={`flex items-center justify-between border-b border-charcoal/15 px-2 py-3 text-left transition-colors ${n === i ? "text-rust" : "text-charcoal"}`}>
                <span className="display text-lg lg:text-2xl">{k.name}</span>
                <span aria-hidden className={`hidden h-0.5 w-8 bg-orange transition-opacity lg:block ${n === i ? "opacity-100" : "opacity-0"}`} />
              </button>
            ))}
          </div>
        </div>
        <div id="cat-panel" role="tabpanel" className="relative min-h-[420px] overflow-hidden rounded-container bg-charcoal lg:min-h-0">
          {CATEGORIES.map((k, n) => (
            <div key={k.name} aria-hidden={n !== i} className={`absolute inset-0 transition-opacity duration-500 ${n === i ? "opacity-100" : "opacity-0"}`}><Photo k={k.image} alt={k.name} /></div>
          ))}
          <div className="scrim absolute inset-0" />
          <div className="on-dark absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 lg:p-8">
            <div>
              <h3 className="display text-3xl text-white lg:text-4xl">{c.name}</h3>
              <p className="mt-2 max-w-[40ch] text-white/90">{c.line}</p>
            </div>
            <a href={`#/menu?cat=${encodeURIComponent(c.name)}`} className="btn btn-primary">View {count} dishes</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Offers() {
  const { dish } = useStore();
  const deals = [
    { k: "Combo offer", id: "combo", off: "15% off", code: "SAVORA15", line: "Fire Stack, peri peri fries and a drink" },
    { k: "Family meals", id: "family", off: "20% off", code: "FAMILY20", line: "The Family Table Feast for four" },
    { k: "Weekend specials", id: "weekend", off: "₹100 off", code: "WEEKEND100", line: "Three pastas, garlic bread and coolers" },
  ];
  const [copied, setCopied] = useState(false);
  return (
    <section className="bg-peach py-20 lg:py-28">
      <div className="wrap">
        <SectionHead title="MORE FLAVOUR. MORE TO LOVE." text="Bundled meals and short-run deals. Pick one and the code goes straight onto your cart." />
        <div className="grid gap-5 lg:grid-cols-12">
          <article className="on-dark relative min-h-[460px] overflow-hidden rounded-container bg-charcoal lg:col-span-7 lg:row-span-2">
            <Photo k="k-combo" alt={dish("combo")!.name} className="absolute inset-0" pos="30% 60%" />
            <div className="scrim absolute inset-0" />
            <span className="absolute top-5 left-5 rounded-element bg-orange px-3 py-1.5 text-sm font-semibold text-charcoal">{deals[0].k}</span>
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 lg:p-8">
              <div><p className="display text-5xl text-white lg:text-6xl">{deals[0].off}</p><p className="mt-2 text-white/90">{deals[0].line}</p></div>
              <Claim id="combo" code="SAVORA15" />
            </div>
          </article>
          {deals.slice(1).map((o) => (
            <article key={o.id} className="grid overflow-hidden rounded-container bg-white sm:grid-cols-2 lg:col-span-5">
              <div className="aspect-[16/10] sm:aspect-auto sm:min-h-56"><Photo k={dish(o.id)!.image} alt={dish(o.id)!.name} /></div>
              <div className="flex flex-col p-5">
                <h3 className="display text-2xl">{o.k}</h3>
                <p className="num mt-1 text-lg font-semibold text-rust">{o.off}</p>
                <p className="mt-2 flex-1 text-sm text-stone">{o.line}</p>
                <div className="mt-4"><Claim id={o.id} code={o.code} ghost /></div>
              </div>
            </article>
          ))}
          <article className="on-dark relative grid overflow-hidden rounded-container bg-charcoal text-white md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:col-span-12">
            <div className="p-6 lg:p-10">
              <h3 className="display text-3xl text-white lg:text-4xl">Free delivery on your first order</h3>
              <p className="caption mt-3 text-amber">Limited-time promotion</p>
              <p className="mt-3 max-w-[50ch] text-fog">Use FIRSTBITE at checkout this month. The code applies across every kitchen.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#/menu?offer=FIRSTBITE" className="btn btn-primary">Use FIRSTBITE</a>
                <button className="btn btn-ghost" onClick={() => { navigator.clipboard?.writeText("FIRSTBITE").catch(() => {}); setCopied(true); }}>{copied ? "Copied" : "Copy code"}</button>
              </div>
            </div>
            <div className="relative min-h-64"><Photo k="k-limited" alt="Freshly baked margherita pizza" className="absolute inset-0" /></div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Claim({ id, code, ghost }: { id: string; code: string; ghost?: boolean }) {
  const { add, setCoupon } = useStore();
  return <button className={`btn ${ghost ? "btn-dark btn-sm" : "btn-primary"}`} onClick={() => { add(id); setCoupon(code); }}>Claim offer</button>;
}

const WHY = [
  { I: Leaf, t: "Fresh Ingredients", d: "Produce arrives each morning. Dough, pasta and sauces are made in house." },
  { I: ChefHat, t: "Expert Chefs", d: "Each station is run by a cook trained in that cuisine." },
  { I: Bike, t: "Fast Delivery", d: "Kitchens sit close to you, with sealed packaging for the ride." },
  { I: ShieldCheck, t: "Secure Payments", d: "Pay by UPI, card or cash on delivery." },
  { I: BadgeCheck, t: "Quality Guarantee", d: "If a dish arrives wrong or cold, we replace it or refund you." },
];

function Why() {
  return (
    <section className="wrap grid gap-10 py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:py-32">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h2 className="display text-section">Why people come back</h2>
        <div className="arch mt-8 hidden aspect-[4/4.4] max-w-sm overflow-hidden lg:block"><Photo k="plating" alt="A chef finishing dishes at the pass" /></div>
      </div>
      <ol className="border-t-2 border-charcoal">
        {WHY.map(({ I, t, d }) => (
          <li key={t} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 gap-y-1 border-b border-line py-7 sm:grid-cols-[2.5rem_minmax(0,14rem)_minmax(0,1fr)] sm:items-baseline lg:py-12">
            <I size={24} strokeWidth={1.4} className="self-center text-rust" aria-hidden />
            <h3 className="display text-2xl">{t}</h3>
            <p className="col-start-2 text-stone sm:col-start-3">{d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Reviews() {
  const { reviews, dish } = useStore();
  const list = reviews.filter((r) => !r.hidden);
  const [i, setI] = useState(0);
  const r = list[i % Math.max(list.length, 1)];
  if (!r) return null;
  const d = dish(r.dish);
  return (
    <section className="on-dark bg-charcoal py-20 text-white lg:py-28">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div>
          <h2 className="display text-section text-white">From our guests</h2>
          <motion.figure key={r.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }} className="mt-10" aria-live="polite">
            <Stars n={r.stars} size={18} />
            <blockquote className="display mt-5 text-2xl leading-snug text-warm sm:text-3xl lg:min-h-40">“{r.text}”</blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <Avatar name={r.name} size={52} />
              <span><span className="block font-semibold text-white">{r.name}</span>{d && <a href={`#/dish/${d.id}`} className="text-sm text-amber underline-offset-4 hover:underline">Ordered the {d.name}</a>}</span>
            </figcaption>
          </motion.figure>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <button className="icon-btn border border-white/25 text-white hover:bg-ink hover:text-white" aria-label="Previous review" onClick={() => setI((i - 1 + list.length) % list.length)}><ChevronLeft size={18} /></button>
            <button className="icon-btn border border-white/25 text-white hover:bg-ink hover:text-white" aria-label="Next review" onClick={() => setI((i + 1) % list.length)}><ChevronRight size={18} /></button>
            <span className="num ml-2 text-sm text-fog">{(i % list.length) + 1} of {list.length}</span>
            <span className="ml-auto text-sm text-fog">Sample reviews for this demo</span>
          </div>
        </div>
        {d && <div className="aspect-square overflow-hidden rounded-full lg:aspect-auto lg:h-[480px] lg:rounded-[240px]"><Photo k={d.image} alt={d.name} /></div>}
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="wrap py-20 lg:py-32">
      <div className="grid gap-8 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-5 md:row-span-2"><div className="arch aspect-[3/4] overflow-hidden md:aspect-auto md:h-full md:min-h-[640px]"><Photo k="chef" alt="Head chef plating under warm lights" /></div></div>
        <div className="md:col-span-6 md:col-start-7 md:pt-8">
          <h2 className="display text-section">PASSION ON EVERY PLATE.</h2>
          <p className="mt-6 max-w-[48ch] text-lg">Savora began with one open kitchen and a short menu of things we wanted to eat ourselves. Today the wood oven, the tandoor and the wok work side by side, and the same cooks plate for the dining room and for every delivery bag.</p>
          <a href="#/story" className="btn btn-dark mt-8">Read our story</a>
        </div>
        <div className="grid grid-cols-2 gap-4 md:col-span-7 md:col-start-6 md:mt-6 md:gap-6">
          <figure><div className="aspect-[4/5] overflow-hidden"><Photo k="kitchen" alt="Noodles tossed in a flaming wok" /></div><figcaption className="caption mt-2 text-stone">The wok station</figcaption></figure>
          <figure className="mt-12"><div className="aspect-[4/5] overflow-hidden"><Photo k="table" alt="Dining room laid for dinner" /></div><figcaption className="caption mt-2 text-stone">The dining room</figcaption></figure>
        </div>
      </div>
    </section>
  );
}

const GALLERY: [string, string, string][] = [
  ["g-1", "Margherita straight from the oven", "col-span-2 row-span-2"],
  ["g-2", "Portobello burger, held up to the light", ""],
  ["g-3", "Evening service on the wok line", "md:row-span-2"],
  ["g-4", "Crisp wings and chilli dip", ""],
  ["g-5", "Dum biryani in a clay handi", "md:col-span-2"],
  ["g-6", "Sliced pizza on the board", ""],
  ["g-7", "Molten chocolate cake", ""],
];

function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="pb-20 lg:pb-28">
      <div className="wrap mb-10 flex flex-wrap items-end justify-between gap-4">
        <h2 className="display text-section">@savora.kitchen</h2>
        <a href="https://instagram.com" target="_blank" rel="noreferrer" className="btn btn-ghost">Follow on Instagram</a>
      </div>
      <div className="grid auto-rows-[150px] grid-cols-2 gap-1 sm:auto-rows-[220px] md:grid-cols-4 md:auto-rows-[260px]">
        {GALLERY.map(([k, c, cls], n) => (
          <button key={k} onClick={() => setOpen(n)} aria-label={`Open photo: ${c}`} className={`group relative overflow-hidden ${cls}`}>
            <Photo k={k} alt={c} />
            <span className="absolute inset-x-0 bottom-0 bg-charcoal/75 px-3 py-2 text-left text-sm text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">{c}</span>
          </button>
        ))}
      </div>
      <Modal open={open !== null} onClose={() => setOpen(null)} title={open !== null ? GALLERY[open][1] : ""}>
        {open !== null && (
          <div>
            <div className="aspect-square overflow-hidden rounded-element"><Photo k={GALLERY[open][0]} alt={GALLERY[open][1]} /></div>
            <div className="mt-4 flex justify-between">
              <button className="btn btn-ghost btn-sm" onClick={() => setOpen((open + 6) % 7)}>Previous</button>
              <button className="btn btn-ghost btn-sm" onClick={() => setOpen((open + 1) % 7)}>Next</button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}

export default function Home() {
  return <><Hero /><Signature /><Categories /><Offers /><Why /><Reviews /><Story /><Gallery /></>;
}
