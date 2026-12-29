"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { COUPONS, DISHES, REVIEWS, type Coupon, type Dish, type Option } from "./data";

export type CartItem = { key: string; id: string; qty: number; size: Option; addons: Option[]; custom: string[]; note: string };
export type Order = { id: string; items: CartItem[]; total: number; name: string; phone: string; address: string; note: string; pay: string; stage: number; placed: number; rider?: string };
export type User = { name: string; phone: string; email: string };
export type Address = { id: string; label: string; line: string };

export type Review = (typeof REVIEWS)[number] & { id: number; reply?: string; hidden?: boolean };

const base = { name: "Regular", price: 0 };

export function route() {
  const h = typeof window === "undefined" ? "" : window.location.hash.slice(1);
  return h.split("?")[0] || "/";
}
export function query() {
  const h = window.location.hash;
  return new URLSearchParams(h.includes("?") ? h.slice(h.indexOf("?") + 1) : "");
}
export function go(to: string) {
  window.location.hash = to;
}

export function unitPrice(i: CartItem, d?: Dish) {
  return (d?.price ?? 0) + i.size.price + i.addons.reduce((a, b) => a + b.price, 0);
}

const demoOrders: Order[] = [
  ["SV-20481", ["truffle", "fries"], 698, "Aditi Kulkarni", 0, "Indiranagar"],
  ["SV-20480", ["pepperoni"], 679, "Vikram Joshi", 1, "Koramangala"],
  ["SV-20479", ["thali", "mango"], 928, "Neha Iyer", 2, "Domlur"],
  ["SV-20478", ["family"], 1999, "Sanjay Pillai", 3, "HAL 2nd Stage"],
  ["SV-20477", ["lava", "coffee"], 548, "Meera Das", 4, "Ulsoor"],
  ["SV-20476", ["biryani", "butter"], 1098, "Arjun Reddy", 4, "Jeevan Bhima Nagar"],
  ["SV-20475", ["hakka", "dumpling"], 728, "Ishita Bose", 1, "CBD"],
  ["SV-20474", ["stack"], 579, "Kabir Malhotra", 0, "Old Airport Road"],
  ["SV-20473", ["alfredo", "tiramisu"], 868, "Tanvi Desai", 4, "Indiranagar"],
  ["SV-20472", ["combo"], 749, "Farhan Ali", 3, "Koramangala"],
].map(([id, ds, total, name, stage, area], i) => ({
  id: id as string, total: total as number, name: name as string, stage: stage as number,
  items: (ds as string[]).map((d) => ({ key: d, id: d, qty: 1, size: base, addons: [], custom: [], note: "" })),
  phone: "98xxxxxx" + (10 + i), address: `Flat ${12 + i}, ${area}`, note: "", pay: i % 2 ? "UPI" : "Card",
  placed: Date.now() - (i + 1) * 17 * 60000, rider: ["Ravi", "Imran", "Suresh", "Deepak"][i % 4],
}));

function useStoreValue() {
  const [path, setPath] = useState("/");
  const [ready, setReady] = useState(false);
  const [dishes, setDishes] = useState<Dish[]>(DISHES);
  const [coupons, setCoupons] = useState<Coupon[]>(COUPONS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wish, setWish] = useState<string[]>([]);
  const [coupon, setCoupon] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [admin, setAdmin] = useState<Order[]>(demoOrders);
  const [user, setUser] = useState<User | null>(null);
  const [addresses, setAddresses] = useState<Address[]>([
    { id: "a1", label: "Home", line: "302 Lakeview Apartments, 12th Main, Indiranagar, Bengaluru 560038" },
    { id: "a2", label: "Office", line: "4th Floor, Embassy Point, Infantry Road, Bengaluru 560001" },
  ]);
  const [reviews, setReviews] = useState<Review[]>(REVIEWS.map((r, id) => ({ ...r, id })));
  const [toast, setToast] = useState<string | null>(null);
  const [settings, setSettings] = useState({ name: "Savora Indiranagar", delivery: 49, tax: 5, open: true, notify: true, auto: false, phone: "+91 80 4000 2230" });

  useEffect(() => {
    const on = () => { setPath(route()); setToast(null); };
    on();
    window.addEventListener("hashchange", on);
    try {
      const s = JSON.parse(localStorage.getItem("savora") || "{}");
      if (s.cart) setCart(s.cart);
      if (s.wish) setWish(s.wish);
      if (s.orders) setOrders(s.orders);
      if (s.user) setUser(s.user);
      if (s.addresses) setAddresses(s.addresses);
    } catch { /* storage unavailable */ }
    setReady(true);
    return () => window.removeEventListener("hashchange", on);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem("savora", JSON.stringify({ cart, wish, orders, user, addresses })); } catch { /* ignore */ }
  }, [ready, cart, wish, orders, user, addresses]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const dish = useCallback((id: string) => dishes.find((d) => d.id === id), [dishes]);

  const add = (id: string, o: Partial<CartItem> = {}) => {
    const size = o.size ?? base;
    const addons = o.addons ?? [];
    const custom = o.custom ?? [];
    const note = o.note ?? "";
    const key = [id, size.name, addons.map((a) => a.name).join(","), custom.join(","), note].join("|");
    setCart((c) => {
      const hit = c.find((x) => x.key === key);
      if (hit) return c.map((x) => (x.key === key ? { ...x, qty: x.qty + (o.qty ?? 1) } : x));
      return [...c, { key, id, qty: o.qty ?? 1, size, addons, custom, note }];
    });
    setToast(`${dish(id)?.name} added to your bag`);
  };
  const setQty = (key: string, qty: number) => setCart((c) => (qty <= 0 ? c.filter((x) => x.key !== key) : c.map((x) => (x.key === key ? { ...x, qty } : x))));
  const toggleWish = (id: string) => setWish((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));

  const totals = useMemo(() => {
    const subtotal = cart.reduce((a, i) => a + unitPrice(i, dishes.find((d) => d.id === i.id)) * i.qty, 0);
    const c = coupons.find((x) => x.code === coupon && x.active && subtotal >= x.min);
    const discount = !c ? 0 : c.kind === "pct" ? Math.round((subtotal * c.value) / 100) : c.kind === "flat" ? Math.min(c.value, subtotal) : 0;
    const delivery = !subtotal || c?.kind === "ship" ? 0 : settings.delivery;
    const tax = Math.round(((subtotal - discount) * settings.tax) / 100);
    const count = cart.reduce((a, i) => a + i.qty, 0);
    return { subtotal, discount, delivery, tax, total: subtotal - discount + delivery + tax, count, applied: c ?? null };
  }, [cart, coupon, coupons, dishes, settings]);

  const applyCoupon = (code: string): string | null => {
    const c = coupons.find((x) => x.code === code.trim().toUpperCase() && x.active);
    if (!c) return "That code is not valid. Try SAVORA15 or FIRSTBITE.";
    if (totals.subtotal < c.min) return `${c.code} needs a subtotal of ₹${c.min.toLocaleString("en-IN")}.`;
    setCoupon(c.code);
    return null;
  };

  const placeOrder = (o: Pick<Order, "name" | "phone" | "address" | "note" | "pay">) => {
    const order: Order = { ...o, id: "SV-" + (20500 + orders.length + Math.floor(Math.random() * 400)), items: cart, total: totals.total, stage: 0, placed: Date.now(), rider: "Ravi" };
    setOrders((x) => [order, ...x]);
    setAdmin((x) => [order, ...x]);
    setCart([]);
    setCoupon(null);
    return order;
  };
  const setStage = (id: string, stage: number) => {
    const f = (l: Order[]) => l.map((o) => (o.id === id ? { ...o, stage } : o));
    setOrders(f);
    setAdmin(f);
  };

  return {
    path, ready, dishes, setDishes, dish, coupons, setCoupons, cart, add, setQty, wish, toggleWish, coupon, setCoupon, applyCoupon, totals,
    orders, admin, setAdmin, placeOrder, setStage, user, setUser, addresses, setAddresses, reviews, setReviews, toast, setToast, settings, setSettings,
  };
}

const Ctx = createContext<ReturnType<typeof useStoreValue> | null>(null);
export function StoreProvider({ children }: { children: ReactNode }) {
  return <Ctx.Provider value={useStoreValue()}>{children}</Ctx.Provider>;
}
export function useStore() {
  return useContext(Ctx)!;
}
