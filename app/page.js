import Link from "next/link";
import { Bluetooth, ShieldCheck, Wallet, Rocket, Receipt } from "lucide-react";
import Section from "../components/Section";

export default function Home() {
  return (
    <div className="space-y-12">
      <header className="text-center py-10">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Offline & Local XRPL Payments via BLE
        </h1>
        <p className="mt-4 text-neutral-400 max-w-2xl mx-auto">
          XcceptaPay enables wallet-to-wallet transactions without internet, ideal for vending, food trucks,
          and peer-to-peer commerce. Designed for low-power devices and intermittent connectivity.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link href="/grant" className="btn btn-primary"><Rocket className="size-4" /> Grant Overview</Link>
          <Link href="/docs/architecture" className="btn btn-outline"><ShieldCheck className="size-4" /> Technical Docs</Link>
        </div>
      </header>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          { icon: <Bluetooth />, title: "BLE-first", desc: "Broadcast-only + handshake flows with robust retry logic." },
          { icon: <ShieldCheck />, title: "Secure Signing", desc: "On-device signing with XRPL best practices; no seed leaves the device." },
          { icon: <Receipt />, title: "Receipts & Audit", desc: "Human-readable receipts; on-ledger settlement when online." },
        ].map((f, i) => (
          <div key={i} className="card p-6">
            <div className="size-10 rounded-xl bg-white text-black flex items-center justify-center mb-4">
              {f.icon}
            </div>
            <h3 className="font-semibold text-lg mb-1">{f.title}</h3>
            <p className="text-neutral-400 text-sm">{f.desc}</p>
          </div>
        ))}
      </div>

      <Section title="How it works" eyebrow="Overview">
        <ol className="grid md:grid-cols-3 gap-6 list-decimal list-inside">
          <li className="card p-4">
            <h4 className="font-semibold mb-1"><Wallet className="inline size-4 mr-2" /> Device Wallet</h4>
            <p className="text-neutral-400 text-sm">
              Each device maintains an XRPL wallet. Keys are generated and stored locally.
            </p>
          </li>
          <li className="card p-4">
            <h4 className="font-semibold mb-1"><Bluetooth className="inline size-4 mr-2" /> BLE Handshake</h4>
            <p className="text-neutral-400 text-sm">
              Payer broadcasts intent; Payee confirms. Payloads are minimal and signed.
            </p>
          </li>
          <li className="card p-4">
            <h4 className="font-semibold mb-1"><ShieldCheck className="inline size-4 mr-2" /> Settlement</h4>
            <p className="text-neutral-400 text-sm">
              When online, transactions are submitted to XRPL, with retries and conflict resolution.
            </p>
          </li>
        </ol>
      </Section>

      <Section title="Why now?" eyebrow="Context">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold mb-2">Resilient Payments</h4>
            <p className="text-neutral-400">
              Connectivity isn’t guaranteed in field ops, events, or mobile retail. XcceptaPay focuses on
              resilient exchange-of-value, syncing to XRPL as connectivity returns.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Open & Interoperable</h4>
            <p className="text-neutral-400">
              Built for Android and iOS using native BLE stacks. Protocol spec published for vendors and integrators.
            </p>
          </div>
        </div>
      </Section>

      <div className="text-center">
        <Link href="/demo" className="btn btn-primary">View Interactive Demo</Link>
      </div>
    </div>
  );
}
