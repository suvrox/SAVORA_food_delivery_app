"use client";
import { useEffect, useState } from "react";
import { Heart, House, Menu, Search, ShoppingBag, User, UtensilsCrossed, X } from "lucide-react";
import { inr } from "@/lib/data";
import { go, useStore } from "@/lib/store";
import { Bill, CartLines } from "./Ordering";
import { Logo, Modal, Photo, Veg } from "./ui";

const NAV = [["Home", "/"], ["Menu", "/menu"], ["Our Story", "/story"], ["Locations", "/locations"], ["Catering", "/catering"], ["Contact", "/contact"]];

function Count({ n }: { n: number }) {
  if (!n) return null;
  return <span className="num absolute top-0.5 right-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-orange px-1 text-[11px] font-semibold text-charcoal">{n}</span>;
}

export function Header() {
  const { path, totals, wish, dishes } = useStore();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [bag, setBag] = useState(false);
  const [q, setQ] = useState("");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { setMenu(false); setSearch(false); setBag(false); }, [path]);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const hits = dishes.filter((d) => (d.name + d.cat + d.desc).toLowerCase().includes(q.toLowerCase())).slice(0, 6);

  return (
    <>
      <a href="#/menu?offer=FIRSTBITE" className="block bg-orange px-4 py-2 text-center text-xs text-balance font-semibold sm:text-sm text-charcoal transition-colors hover:bg-amber">
        FREE DELIVERY ON YOUR FIRST ORDER — ORDER NOW
      </a>
      <header className={`sticky top-0 z-40 border-b bg-white transition-colors ${scrolled ? "border-line" : "border-transparent"}`}>
        <div className="wrap flex h-16 items-center gap-4 lg:h-18">
          <button className="icon-btn -ml-2 lg:hidden" aria-label="Open menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}</button>
          <a href="#/" aria-label="Savora home"><Logo /></a>
          <nav aria-label="Main" className="mx-auto hidden items-center gap-1 lg:flex">
            {NAV.map(([l, h]) => (
              <a key={h} href={`#${h}`} aria-current={path === h ? "page" : undefined}
                className={`relative px-3 py-2 text-sm font-medium transition-colors hover:text-rust ${path === h ? "text-rust after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-orange" : "text-charcoal"}`}>{l}</a>
            ))}
          </nav>
          <div className="-mr-2 ml-auto flex items-center lg:ml-0">
            <button className="icon-btn" aria-label="Search" onClick={() => setSearch(true)}><Search size={19} strokeWidth={1.5} /></button>
            <a href="#/account" className="icon-btn hidden min-[360px]:inline-grid" aria-label="Account"><User size={19} strokeWidth={1.5} /></a>
            <a href="#/wishlist" className="icon-btn hidden sm:inline-grid" aria-label={`Wishlist, ${wish.length} items`}><Heart size={19} strokeWidth={1.5} /><Count n={wish.length} /></a>
            <button className="icon-btn" aria-label={`Shopping bag, ${totals.count} items`} onClick={() => setBag(true)}><ShoppingBag size={19} strokeWidth={1.5} /><Count n={totals.count} /></button>
          </div>
        </div>
        {menu && (
          <nav aria-label="Mobile" className="wrap grid border-t border-line pb-4 lg:hidden">
            {NAV.map(([l, h]) => <a key={h} href={`#${h}`} className={`display border-b border-line py-3 text-2xl ${path === h ? "text-rust" : "text-charcoal"}`}>{l}</a>)}
            <div className="mt-4 flex gap-2"><a href="#/app" className="btn btn-ghost btn-sm">Mobile app</a><a href="#/admin" className="btn btn-ghost btn-sm">Admin</a></div>
          </nav>
        )}
      </header>

      <Modal open={search} onClose={() => setSearch(false)} title="Search dishes">
        <form onSubmit={(e) => { e.preventDefault(); setSearch(false); go(`/menu?q=${encodeURIComponent(q)}`); }}>
            <input className="field" aria-label="Search dishes" placeholder="Pizza, biryani, lava cake" value={q} onChange={(e) => setQ(e.target.value)} />
        </form>
        <ul className="mt-3 divide-y divide-line">
          {hits.map((d) => (
            <li key={d.id}><a href={`#/dish/${d.id}`} className="flex items-center gap-3 py-2.5 hover:text-rust">
              <span className="size-12 shrink-0 overflow-hidden rounded-inner"><Photo k={d.image} alt="" /></span>
              <span className="flex flex-1 items-center gap-2 font-medium"><Veg veg={d.veg} />{d.name}</span>
              <span className="num text-sm">{inr(d.price)}</span>
            </a></li>
          ))}
          {!hits.length && <li className="py-6 text-sm text-stone">No dishes match “{q}”.</li>}
        </ul>
      </Modal>

      <Modal side open={bag} onClose={() => setBag(false)} title={`Your bag (${totals.count})`}>
        {totals.count ? (
          <div className="space-y-5">
            <CartLines />
            <div className="border-t border-line pt-4"><Bill /></div>
            <div className="grid gap-2">
              <a href="#/checkout" className="btn btn-primary">Checkout</a>
              <a href="#/cart" className="btn btn-ghost">View cart</a>
            </div>
          </div>
        ) : (
          <div className="py-10 text-center">
            <p className="text-stone">Your bag is empty.</p>
            <a href="#/menu" className="btn btn-primary mt-4">Browse the menu</a>
          </div>
        )}
      </Modal>
    </>
  );
}

export function BottomNav() {
  const { path, totals, wish } = useStore();
  const items = [{ l: "Home", h: "/", I: House }, { l: "Menu", h: "/menu", I: UtensilsCrossed }, { l: "Saved", h: "/wishlist", I: Heart, n: wish.length }, { l: "Cart", h: "/cart", I: ShoppingBag, n: totals.count }, { l: "Account", h: "/account", I: User }];
  return (
    <nav aria-label="Bottom" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
      {items.map(({ l, h, I, n }) => (
        <a key={h} href={`#${h}`} aria-current={path === h ? "page" : undefined} className={`relative flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium ${path === h ? "text-rust" : "text-stone"}`}>
          <span className="relative"><I size={20} strokeWidth={1.5} />{n ? <span className="absolute -top-2 -right-3 size-0"><span className="num absolute -right-1 grid h-4 min-w-4 place-items-center rounded-full bg-orange px-1 text-[11px] text-charcoal">{n}</span></span> : null}</span>
          {l}
        </a>
      ))}
    </nav>
  );
}

export function ExperienceSwitch() {
  const { path } = useStore();
  const cur = path.startsWith("/app") ? "app" : path.startsWith("/admin") ? "admin" : "site";
  if (cur === "site") return null;
  const opts = [["site", "Website", "/"], ["app", "Mobile app", "/app"], ["admin", "Admin", "/admin"]];
  return (
    <nav aria-label="Switch experience" className="flex items-center gap-1 border-b border-line bg-charcoal px-3 py-1.5 text-sm text-white on-dark">
      <span className="mr-auto hidden text-fog sm:inline">Savora prototype</span>
      {opts.map(([k, l, h]) => <a key={k} href={`#${h}`} aria-current={cur === k ? "page" : undefined} className={`rounded-inner px-3 py-1.5 ${cur === k ? "bg-orange text-charcoal" : "text-fog hover:text-white"}`}>{l}</a>)}
    </nav>
  );
}

export function Footer() {
  const [mail, setMail] = useState("");
  const [saved, setSaved] = useState(false);
  const col = (t: string, links: [string, string][]) => (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-white">{t}</h3>
      <ul className="space-y-2 text-sm">{links.map(([l, h]) => <li key={l}><a href={h} className="text-fog transition-colors hover:text-amber">{l}</a></li>)}</ul>
    </div>
  );
  return (
    <footer className="on-dark bg-charcoal text-fog">
      <div className="wrap pt-16 pb-8 lg:pt-24">
        <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div>
            <Logo light className="text-5xl sm:text-7xl" />
            <p className="display mt-4 text-xl text-amber">GOOD FOOD. BEAUTIFULLY DELIVERED.</p>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); setSaved(true); }} className="lg:self-end">
            <label htmlFor="news" className="block text-sm font-semibold text-white">Newsletter</label>
            <p className="mt-1 text-sm">New dishes and weekend offers, once a week.</p>
            {saved ? <p role="status" className="mt-4 rounded-element bg-ink p-3 text-sm text-white">Demo preview: {mail} would be subscribed once an email service is connected.</p> : (
              <div className="mt-4 flex flex-wrap gap-2">
                <input id="news" type="email" required placeholder="Email address" className="field min-w-0 flex-1" value={mail} onChange={(e) => setMail(e.target.value)} />
                <button className="btn btn-primary">Subscribe</button>
              </div>
            )}
          </form>
        </div>
        <div className="grid grid-cols-2 gap-8 py-12 md:grid-cols-3 lg:grid-cols-6">
          {col("Menu", [["Burgers", "#/menu?cat=Burgers"], ["Pizza", "#/menu?cat=Pizza"], ["Pasta", "#/menu?cat=Pasta"], ["Indian Cuisine", "#/menu?cat=Indian%20Cuisine"], ["Desserts", "#/menu?cat=Desserts"]])}
          {col("About", [["Our Story", "#/story"], ["Catering", "#/catering"], ["Contact", "#/contact"], ["Mobile app", "#/app"], ["Admin dashboard", "#/admin"]])}
          {col("Locations", [["Bandra, Mumbai", "#/locations"], ["Indiranagar, Bengaluru", "#/locations"], ["Khan Market, New Delhi", "#/locations"]])}
          <div className="text-sm">
            <h3 className="mb-3 font-semibold text-white">Contact</h3>
            <p><a href="tel:+918040002230" className="hover:text-amber">+91 80 4000 2230</a></p>
            <p className="mt-2 break-words"><a href="mailto:hello@savora.example" className="hover:text-amber">hello@savora.example</a></p>
          </div>
          <div className="text-sm">
            <h3 className="mb-3 font-semibold text-white">Delivery</h3>
            <p>Within 8 km of each kitchen. ₹49 flat, free on your first order.</p>
            <a href="#/track" className="mt-2 inline-block text-amber underline underline-offset-4">Track an order</a>
          </div>
          <div className="text-sm">
            <h3 className="mb-3 font-semibold text-white">Opening hours</h3>
            <p>Monday to Thursday<br />11 am to 11 pm</p>
            <p className="mt-2">Friday to Sunday<br />11 am to 11:30 pm</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm">
          <p>Savora concept demo. Sample menu and data. Photographs from <a className="underline" href="https://www.pexels.com" target="_blank" rel="noreferrer">Pexels</a> and <a className="underline" href="https://unsplash.com" target="_blank" rel="noreferrer">Unsplash</a>.</p>
          <ul className="flex gap-4">
            {[["Instagram", "https://instagram.com"], ["Facebook", "https://facebook.com"], ["YouTube", "https://youtube.com"], ["X", "https://x.com"]].map(([l, h]) => <li key={l}><a href={h} target="_blank" rel="noreferrer" className="hover:text-amber">{l}</a></li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}
