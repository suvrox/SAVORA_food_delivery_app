"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Check } from "lucide-react";
import { StoreProvider, useStore } from "@/lib/store";
import { BottomNav, ExperienceSwitch, Footer, Header } from "./Chrome";
import Home from "@/screens/Home";
import { CartPage, CheckoutPage, DishPage, MenuPage, PageTitle, TrackPage } from "@/screens/Shop";
import { AccountPage, CateringPage, ContactPage, LocationsPage, StoryPage, WishlistPage } from "@/screens/Info";
import MobileApp from "@/screens/MobileApp";
import Admin from "@/screens/Admin";

function Router() {
  const { path, ready, toast } = useStore();
  const [hash, setHash] = useState("");
  useEffect(() => {
    const f = () => setHash(window.location.hash);
    f(); window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [path]);
  if (!ready) return <div className="min-h-dvh" />;
  const [, seg = "", a, b] = path.split("/");

  let page;
  if (seg === "app") page = <MobileApp screen={a || "splash"} id={b} />;
  else if (seg === "admin") page = <Admin view={a || "overview"} />;
  else {
    const routes: Record<string, React.ReactNode> = {
      "": <Home />, menu: <MenuPage key={hash} />, dish: <DishPage key={a} id={a} />, cart: <CartPage />, checkout: <CheckoutPage />, track: <TrackPage id={a} />,
      story: <StoryPage />, locations: <LocationsPage />, catering: <CateringPage />, contact: <ContactPage />, wishlist: <WishlistPage />, account: <AccountPage />,
    };
    page = (
      <div className="pb-16 md:pb-0">
        <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }} className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-element focus:bg-white focus:p-3">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1} className="min-h-[60dvh] outline-none">{routes[seg] ?? <PageTitle title="Page not found" text="That page is not on the menu." />}</main>
        <Footer />
        <BottomNav />
        {seg === "" && (
          <nav aria-label="Other experiences" className="fixed right-4 bottom-4 z-30 hidden items-center gap-1 rounded-element border border-white/15 bg-charcoal p-1 text-sm shadow-lift md:flex on-dark">
            <span className="rounded-inner bg-orange px-3 py-1.5 font-medium text-charcoal">Website</span>
            <a href="#/app" className="rounded-inner px-3 py-1.5 text-fog hover:text-white">Mobile app</a>
            <a href="#/admin" className="rounded-inner px-3 py-1.5 text-fog hover:text-white">Admin</a>
          </nav>
        )}
      </div>
    );
  }
  return (
    <>
      <ExperienceSwitch />
      {page}
      {seg !== "app" && <div aria-live="polite" className="pointer-events-none fixed inset-x-0 top-24 z-50 flex justify-center px-4">
        <AnimatePresence>
          {toast && <motion.p key={toast} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="flex items-center gap-2 rounded-element bg-charcoal px-4 py-2.5 text-sm text-white shadow-lift"><Check size={16} className="text-amber" />{toast}</motion.p>}
        </AnimatePresence>
      </div>}
    </>
  );
}

export default function App() {
  return <MotionConfig reducedMotion="user"><StoreProvider><Router /></StoreProvider></MotionConfig>;
}
