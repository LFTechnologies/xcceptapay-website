export const metadata = {
  title: "XcceptaPay — Offline & Local XRPL Payments",
  description: "BLE-based wallet-to-wallet XRPL payments for vending, food trucks, and peer-to-peer commerce.",
};

import "./globals.css";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-brand-bg text-neutral-200 antialiased">
        <Nav />
        <main className="container py-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
