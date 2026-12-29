"use client";
import { useState, type FormEvent } from "react";
import { Clock, MapPin, Phone } from "lucide-react";
import { inr, LOCATIONS, STAGES } from "@/lib/data";
import { useStore } from "@/lib/store";
import { Badge, Field, Leader, Photo } from "@/components/ui";
import { DishCard, PageTitle } from "./Shop";

export function StoryPage() {
  const chapters = [
    ["chef", "One cook at every station", "Our brigade is small on purpose. The pizza maker only makes pizza and the wok cook only works the flame, so each plate gets full attention."],
    ["kitchen", "Fire before shortcuts", "Sauces simmer for hours and biryani is sealed under dough. Nothing is reheated for delivery."],
    ["interior", "A room worth staying in", "Warm wood, low light and an open pass. Come in for dinner or let the same kitchen come to you."],
  ];
  return (
    <>
      <div className="wrap grid gap-10 py-14 lg:grid-cols-2 lg:items-center lg:py-24">
        <div>
          <h1 className="display text-hero">PASSION ON EVERY PLATE.</h1>
          <p className="mt-6 max-w-[48ch] text-lg">Savora is a neighbourhood restaurant that cooks across cuisines with one standard: real fire, fresh produce and food that tastes right wherever you eat it.</p>
        </div>
        <div className="aspect-[4/3] overflow-hidden rounded-container"><Photo k="dining" alt="A chef's plate set on a dinner table" eager /></div>
      </div>
      <div className="bg-warm py-16 lg:py-24">
        <div className="wrap space-y-16 lg:space-y-24">
          {chapters.map(([k, t, d], i) => (
            <section key={k} className="grid items-center gap-8 md:grid-cols-2 lg:gap-20">
              <div className={`aspect-[5/4] overflow-hidden ${i % 2 ? "md:order-2" : ""}`}><Photo k={k} alt={t} /></div>
              <div><h2 className="display text-3xl lg:text-4xl">{t}</h2><p className="mt-4 max-w-[46ch] text-lg">{d}</p></div>
            </section>
          ))}
        </div>
      </div>
      <div className="wrap flex flex-wrap gap-3 py-16"><a href="#/menu" className="btn btn-primary">Order online</a><a href="#/locations" className="btn btn-ghost">Find a restaurant</a></div>
    </>
  );
}

export function LocationsPage() {
  const [sel, setSel] = useState(0);
  const l = LOCATIONS[sel];
  return (
    <>
      <PageTitle title="Visit us" text="Three dining rooms, each with its own delivery kitchen." />
      <div className="wrap grid gap-8 py-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <ul className="divide-y divide-line border-y border-line">
          {LOCATIONS.map((x, i) => (
            <li key={x.id}><button onClick={() => setSel(i)} aria-pressed={i === sel} className={`w-full px-4 py-6 text-left transition-colors ${i === sel ? "bg-peach" : "hover:bg-warm"}`}>
              <span className="display block text-2xl text-charcoal">{x.city}</span><span className="mt-1 block text-sm text-stone">{x.name}</span>
            </button></li>
          ))}
        </ul>
        <div>
          <div className="aspect-[16/10] overflow-hidden rounded-container"><Photo k={l.image} alt={`${l.name} dining room`} /></div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <h2 className="display text-3xl">{l.name}</h2>
              <ul className="mt-4 space-y-2 text-sm">
                <li className="flex gap-2"><MapPin size={16} className="text-stone" />{l.addr}</li>
                <li className="flex gap-2"><Clock size={16} className="text-stone" />Open daily, {l.hours}</li>
                <li className="flex gap-2"><Phone size={16} className="text-stone" /><a href={`tel:${l.phone.replace(/\s/g, "")}`} className="link-u">{l.phone}</a></li>
              </ul>
            </div>
            <div className="flex flex-col gap-2 sm:items-end sm:justify-end">
              <a href="#/menu" className="btn btn-primary">Order from {l.city}</a>
              <a className="btn btn-ghost" target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.addr + " " + l.city)}`}>Get directions</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function DemoForm({ fields, cta }: { fields: { n: string; t?: string; area?: boolean; half?: boolean }[]; cta: string }) {
  const [done, setDone] = useState(false);
  if (done) return (
    <div role="status" className="rounded-container bg-mist p-6">
      <p className="font-medium text-charcoal">Form preview complete</p>
      <p className="mt-1 text-sm text-stone">This demo has no inbox connected yet, so nothing was sent.</p>
      <button className="btn btn-ghost btn-sm mt-4" onClick={() => setDone(false)}>Fill in again</button>
    </div>
  );
  return (
    <form onSubmit={(e: FormEvent) => { e.preventDefault(); setDone(true); }} className="grid gap-4 sm:grid-cols-2">
      {fields.map((f) => <div key={f.n} className={f.half ? "" : "sm:col-span-2"}><Field label={f.n}>{f.area ? <textarea required rows={4} className="field" /> : <input required type={f.t ?? "text"} className="field" />}</Field></div>)}
      <div className="sm:col-span-2"><button className="btn btn-primary">{cta}</button></div>
    </form>
  );
}

export function CateringPage() {
  const packs = [
    { n: "Office lunch", p: 450, d: "Two mains, bread, rice, salad and a cooler" },
    { n: "Celebration table", p: 950, d: "Live pizza counter, mains, desserts and service staff" },
    { n: "Chef's evening", p: 1800, d: "Five-course tasting menu cooked at your venue" },
  ];
  const [guests, setGuests] = useState(50);
  const [pick, setPick] = useState(1);
  return (
    <>
      <div className="grid lg:grid-cols-2">
        <div className="aspect-[4/3] lg:aspect-auto lg:min-h-[560px]"><Photo k="catering" alt="A catering spread of appetisers and canapés" eager /></div>
        <div className="flex flex-col justify-center bg-warm px-4 py-12 sm:px-10 lg:px-16">
          <h1 className="display text-section">Catering for the whole room</h1>
          <p className="mt-4 max-w-[46ch] text-lg">From a team lunch for twenty to a wedding dinner for four hundred.</p>
          <ul className="mt-8 space-y-4">
            {packs.map((p, i) => (
              <li key={p.n}><button className={`w-full rounded-element p-3 text-left transition-colors ${i === pick ? "bg-white shadow-soft" : "hover:bg-white/60"}`} aria-pressed={i === pick} onClick={() => setPick(i)}>
                <Leader name={<span className="display text-xl">{p.n}</span>} price={`${inr(p.p)} pp`}>{p.d}</Leader>
              </button></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap grid gap-10 py-16 lg:grid-cols-2">
        <div>
          <h2 className="display text-3xl">Estimate your event</h2>
          <label className="mt-6 block text-sm font-medium text-charcoal" htmlFor="g">Guests: <span className="num">{guests}</span></label>
          <input id="g" type="range" min={20} max={400} step={5} value={guests} onChange={(e) => setGuests(+e.target.value)} className="mt-3 w-full accent-rust" />
          <p className="display num mt-6 text-5xl text-charcoal">{inr(guests * packs[pick].p)}</p>
          <p className="mt-2 text-sm text-stone">{packs[pick].n} for {guests} guests, before taxes.</p>
        </div>
        <DemoForm cta="Request a quote" fields={[{ n: "Name", half: true }, { n: "Phone", t: "tel", half: true }, { n: "Event date", t: "date", half: true }, { n: "Venue city", half: true }, { n: "Tell us about the event", area: true }]} />
      </div>
    </>
  );
}

export function ContactPage() {
  return (
    <>
      <PageTitle title="Talk to us" text="Questions about an order, a reservation or a collaboration." />
      <div className="wrap grid gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <dl className="space-y-6">
          {[["Order support", "+91 80 4000 2230"], ["Email", "hello@savora.example"], ["Hours", "Daily, 11 am to 11 pm"]].map(([a, b]) => <div key={a} className="border-b border-line pb-5"><dt className="text-sm text-stone">{a}</dt><dd className="display mt-1 text-2xl break-words text-charcoal">{b}</dd></div>)}
        </dl>
        <DemoForm cta="Send message" fields={[{ n: "Name", half: true }, { n: "Email", t: "email", half: true }, { n: "Subject" }, { n: "Message", area: true }]} />
      </div>
    </>
  );
}

export function WishlistPage() {
  const { wish, dish } = useStore();
  const l = wish.map(dish).filter(Boolean);
  return (
    <>
      <PageTitle title="Wishlist" text={l.length ? `${l.length} saved ${l.length === 1 ? "dish" : "dishes"}` : undefined} />
      <div className="wrap py-12">
        {l.length ? <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">{l.map((d) => <DishCard key={d!.id} d={d!} />)}</div>
          : <div className="py-10 text-center"><p className="text-stone">Tap the heart on any dish to save it here.</p><a href="#/menu" className="btn btn-primary mt-5">Find something you like</a></div>}
      </div>
    </>
  );
}

export function LoginFlow({ onDone, title = "Sign in" }: { onDone?: () => void; title?: string }) {
  const { setUser } = useStore();
  const [step, setStep] = useState<"phone" | "otp" | "name">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [name, setName] = useState("");
  const [err, setErr] = useState("");
  const finish = (u: { name: string; phone: string; email: string }) => { setUser(u); onDone?.(); };
  return (
    <div className="space-y-4">
      <h2 className="display text-3xl">{step === "phone" ? title : step === "otp" ? "Verify your number" : "What should we call you?"}</h2>
      {step === "phone" && (
        <form noValidate className="space-y-4" onSubmit={(e) => { e.preventDefault(); if (!/^[6-9]\d{9}$/.test(phone)) return setErr("Enter a valid 10 digit mobile number"); setErr(""); setStep("otp"); }}>
          <Field label="Mobile number" error={err}>
            <div className="flex gap-2"><span className="grid min-h-11 place-items-center rounded-element bg-mist px-3 text-sm font-medium">+91</span>
              <input className="field" inputMode="numeric" maxLength={10} autoComplete="tel-national" placeholder="9876543210" aria-invalid={!!err} value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))} /></div>
          </Field>
          <button className="btn btn-primary w-full">Continue</button>
          <div className="flex items-center gap-3 text-xs text-stone"><span className="h-px flex-1 bg-line" />or<span className="h-px flex-1 bg-line" /></div>
          <button type="button" className="btn btn-ghost w-full" onClick={() => finish({ name: "Guest Diner", phone: "", email: "diner@example.com" })}>
            <span aria-hidden className="grid size-5 place-items-center rounded-full border border-line text-xs font-semibold">G</span>Continue with Google
          </button>
        </form>
      )}
      {step === "otp" && (
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); if (otp.join("") !== "1234") return setErr("Incorrect code. Use 1234 in this demo."); setErr(""); setStep("name"); }}>
          <p className="text-sm text-stone">Enter the 4 digit code for +91 {phone}. Demo code is <b className="text-charcoal">1234</b>.</p>
          <div className="flex gap-2">
            {otp.map((v, i) => (
              <input key={i} id={`otp${i}`} aria-label={`Digit ${i + 1}`} className="field num h-13 w-12 px-0 text-center text-xl" inputMode="numeric" maxLength={1} autoFocus={i === 0} value={v}
                onChange={(e) => { const c = e.target.value.replace(/\D/g, ""); const n = [...otp]; n[i] = c; setOtp(n); if (c) document.getElementById(`otp${i + 1}`)?.focus(); }}
                onKeyDown={(e) => { if (e.key === "Backspace" && !v) document.getElementById(`otp${i - 1}`)?.focus(); }} />
            ))}
          </div>
          {err && <p role="alert" className="text-sm text-chili">{err}</p>}
          <button className="btn btn-primary w-full">Verify</button>
          <button type="button" className="link-u text-sm" onClick={() => { setStep("phone"); setOtp(["", "", "", ""]); setErr(""); }}>Change number</button>
        </form>
      )}
      {step === "name" && (
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); finish({ name: name.trim(), phone, email: "" }); }}>
          <Field label="Your name"><input autoFocus required minLength={2} className="field" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></Field>
          <button className="btn btn-primary w-full">Create account</button>
        </form>
      )}
      <p className="text-xs text-stone">Demo sign-in. Details stay in this browser only.</p>
    </div>
  );
}

export function AccountPage() {
  const { user, setUser, orders, addresses } = useStore();
  if (!user) return <div className="wrap max-w-md py-16"><LoginFlow title="Sign in to Savora" /></div>;
  return (
    <>
      <PageTitle title={user.name} text={[user.phone && `+91 ${user.phone}`, user.email].filter(Boolean).join(", ")} />
      <div className="wrap grid gap-10 py-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <section>
          <h2 className="display mb-4 text-2xl">Order history</h2>
          {orders.length ? <ul className="divide-y divide-line border-y border-line">{orders.map((o) => (
            <li key={o.id}><a href={`#/track/${o.id}`} className="flex flex-wrap items-center justify-between gap-3 py-4 hover:bg-warm">
              <span><span className="num block font-medium text-charcoal">{o.id}</span><span className="text-sm text-stone">{new Date(o.placed).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span></span>
              <Badge tone={o.stage === 4 ? "green" : "orange"}>{STAGES[o.stage]}</Badge>
              <span className="num font-medium">{inr(o.total)}</span>
            </a></li>))}</ul>
            : <p className="text-stone">No orders yet. <a href="#/menu" className="link-u text-charcoal">Start one</a></p>}
        </section>
        <aside className="space-y-6">
          <div><h2 className="mb-3 font-semibold">Saved addresses</h2>{addresses.map((a) => <p key={a.id} className="mb-3 text-sm"><b className="font-medium text-charcoal">{a.label}</b><br />{a.line}</p>)}</div>
          <div className="grid gap-2 border-t border-line pt-6">
            <a href="#/app" className="btn btn-ghost">Open the mobile app</a>
            <a href="#/admin" className="btn btn-ghost">Open admin dashboard</a>
            <button className="btn btn-dark" onClick={() => setUser(null)}>Sign out</button>
          </div>
        </aside>
      </div>
    </>
  );
}
