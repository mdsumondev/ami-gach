import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getSessionUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Ami Gach — Plant a Tree, Grow a World",
  description: "A gamified tree plantation and environmental impact platform for Bangladesh. Plant, adopt, track and grow trees with your community.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  return (
    <html lang="en">
      <body className="min-h-screen bg-cream text-ink antialiased">
        <Navbar user={user} />
        <main className="mx-auto w-full max-w-7xl px-4 sm:px-6">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
