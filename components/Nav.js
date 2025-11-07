"use client";
import Link from "next/link";
import { Menu, Wallet, Cpu, TruckIcon } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/business", label: "Our Business", icon: <TruckIcon className="size-4" /> },
  { href: "/how-to-pay", label: "How to Pay" },
  { href: "/docs/architecture", label: "Architecture" },
  { href: "/grant", label: "Grant" },
  { href: "/milestones", label: "Milestones" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="border-b border-neutral-800 bg-brand-subtle/30 backdrop-blur">
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="size-8 rounded-xl bg-white text-black flex items-center justify-center font-bold">X</div>
          <span className="font-semibold tracking-wide">XcceptaPay</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:opacity-80">{l.label}</Link>
          ))}
          <Link href="/demo" className="btn btn-primary"><Wallet className="size-4" /> Demo</Link>
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          <Menu />
        </button>
      </div>
      {open && (
        <div className="container pb-4 md:hidden">
          <div className="flex flex-col gap-2">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="px-2 py-2 rounded-lg hover:bg-neutral-900">{l.label}</Link>
            ))}
            <Link href="/demo" className="btn btn-primary mt-2"><Wallet className="size-4" /> Demo</Link>
          </div>
        </div>
      )}
    </header>
  );
}
