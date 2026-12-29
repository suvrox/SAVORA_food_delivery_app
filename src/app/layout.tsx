import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Savora | Good food. Beautifully delivered.", description: "Savora restaurant, online ordering and delivery." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en-IN"><body>{children}</body></html>;
}
