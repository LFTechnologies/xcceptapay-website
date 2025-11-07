import Link from "next/link";
import { Bluetooth, ShieldCheck, Wallet, Rocket, Receipt, TruckIcon } from "lucide-react";
import Section from "../components/Section";

export default function Home() {
  return (
    <div className="space-y-12">
      <header className="text-center py-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-4">
          <TruckIcon className="size-4 text-cyan-400" />
          <span className="text-sm text-cyan-400 font-medium">Powering Real-World Commerce</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Offline XRPL Payments for<br />Mobile Food & Retail
        </h1>
        <p className="mt-4 text-neutral-400 max-w-2xl mx-auto">
          XcceptaPay brings cryptocurrency payments to the real world with <strong className="text-white">zero internet required</strong>.
          Built for our Knightschicken food truck and expanding to mobile retail everywhere.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3 flex-wrap">
          <Link href="/business" className="btn btn-primary"><TruckIcon className="size-4" /> Our Food Truck</Link>
          <Link href="/grant" className="btn btn-outline"><Rocket className="size-4" /> Grant Overview</Link>
          <Link href="/docs/architecture" className="btn btn-outline"><ShieldCheck className="size-4" /> Technical Docs</Link>
        </div>
      </header>

      <Section title="Knightschicken: Our Pilot Business" eyebrow="Real-World Deployment">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-2xl font-bold mb-4">Not Just Theory — We're Building This for Our Food Truck</h3>
            <p className="text-neutral-400 mb-4">
              We operate <strong className="text-white">Knightschicken</strong>, a mobile food truck business with an integrated
              delivery app. Like many mobile vendors, we face a critical challenge: <strong className="text-white">unreliable internet connectivity</strong> means
              we often can't process digital payments when customers need them most.
            </p>
            <p className="text-neutral-400 mb-4">
              XcceptaPay was born from this real-world need. By enabling <strong className="text-white">offline, Bluetooth-based XRPL payments</strong>,
              we can accept cryptocurrency transactions anywhere — at street corners, festivals, parking lots, and events — without
              depending on spotty cellular or WiFi connections.
            </p>
            <div className="flex gap-3 flex-wrap">
              <Link href="/business" className="btn btn-primary">
                <TruckIcon className="size-4" /> Learn About Our Business
              </Link>
              <a href="https://github.com/LFTechnologies/Lucius_Fox_Technologies_Online" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                View Knightschicken Platform →
              </a>
            </div>
          </div>
          <div className="card p-8 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/20">
            <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <TruckIcon className="size-5 text-cyan-400" />
              Why Mobile Retail Needs This
            </h4>
            <ul className="space-y-3 text-neutral-300">
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-1">✓</span>
                <span><strong>No WiFi/Cellular Required</strong> — Operate anywhere</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-1">✓</span>
                <span><strong>Instant Transactions</strong> — No payment processor delays</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-1">✓</span>
                <span><strong>Lower Fees</strong> — No credit card processing costs</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-1">✓</span>
                <span><strong>Crypto-Native</strong> — Tap into growing XRP community</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-1">✓</span>
                <span><strong>Auto-Settlement</strong> — Syncs to XRPL when back online</span>
              </li>
            </ul>
          </div>
        </div>
      </Section>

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

      <Section title="How it works" eyebrow="Technical Overview">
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
