import Section from "../../components/Section";
import Link from "next/link";
import { TruckIcon, CheckCircle } from "lucide-react";

export const metadata = { title: "XcceptaPay — Grant Overview" };

export default function Grant() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-semibold">XRPL Grants — Rolling Application</h1>
      <p className="text-neutral-400">This page mirrors the unified form fields to simplify reviewer evaluation.</p>

      <div className="card p-6 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/20">
        <div className="flex items-start gap-4">
          <div className="size-12 rounded-xl bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
            <TruckIcon className="size-6 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
              Real Business. Real Need. Real Deployment.
              <CheckCircle className="size-5 text-green-400" />
            </h3>
            <p className="text-neutral-300 mb-3">
              <strong>We operate Knightschicken</strong>, a mobile food truck business with an integrated delivery platform
              (similar to Grubhub/DoorDash). XcceptaPay is being built to solve our own real-world payment challenges with
              unreliable internet connectivity at festivals, events, and street locations.
            </p>
            <div className="flex gap-3 flex-wrap">
              <Link href="/business" className="btn btn-outline btn-sm">
                <TruckIcon className="size-4" /> Learn About Our Business
              </Link>
              <a
                href="https://github.com/LFTechnologies/Lucius_Fox_Technologies_Online"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
              >
                View Knightschicken Platform →
              </a>
            </div>
          </div>
        </div>
      </div>

      <Section title="Problem" eyebrow="Context">
        <p className="text-neutral-300 mb-4">
          Mobile vendors and peer-to-peer sellers often operate with unreliable connectivity. Existing crypto
          payment flows assume stable internet. This excludes food trucks, festivals, remote communities, and
          field operations that need resilient, low-friction payments.
        </p>
        <div className="card p-4 bg-neutral-900 border-l-4 border-l-cyan-500">
          <p className="text-neutral-300 text-sm">
            <strong className="text-cyan-400">Our Direct Experience:</strong> Operating Knightschicken, we regularly
            encounter situations where traditional payment processors fail due to poor cellular coverage at street corners,
            parking lots, and outdoor events. This forces us to turn away customers or resort to cash-only operations,
            limiting growth and customer convenience.
          </p>
        </div>
      </Section>

      <Section title="Solution" eyebrow="Approach">
        <p className="text-neutral-300">
          XcceptaPay enables BLE-based wallet-to-wallet payment intent and confirmation, with on-device signing.
          When devices regain connectivity, transactions are submitted to XRPL with idempotent sync and conflict
          handling. A human-readable receipt is produced immediately so commerce can continue.
        </p>
      </Section>

      <Section title="Technical Architecture" eyebrow="Design">
        <ul className="list-disc list-inside text-neutral-300 space-y-1">
          <li>Native BLE (Android/iOS), minimal payloads, signed messages.</li>
          <li>Deterministic wallet derivation; secrets never leave device.</li>
          <li>Offline queue + backoff retries; settlement verification on-ledger.</li>
        </ul>
        <div className="mt-4">
          <Link href="/docs/architecture" className="btn btn-outline">Read the full architecture</Link>
        </div>
      </Section>

      <Section title="Go-To-Market" eyebrow="GTM">
        <div className="space-y-4">
          <div className="card p-4 bg-neutral-900 border-l-4 border-l-green-500">
            <h4 className="font-semibold mb-2 text-green-400">Phase 1: Knightschicken Pilot (Our Food Truck)</h4>
            <p className="text-neutral-300 text-sm">
              Deploy XcceptaPay to our own Knightschicken food truck operations. This gives us immediate real-world
              testing with actual customers, revenue transactions, and diverse operating conditions (festivals, street
              corners, events). We'll iterate based on direct feedback and operational needs.
            </p>
          </div>
          <ul className="list-disc list-inside text-neutral-300 space-y-2 ml-4">
            <li>Expand pilot to additional food trucks & mobile vendors in San Diego/LA corridor</li>
            <li>Release open-source SDK for hardware vendors + Merchant Portal (analytics, receipts)</li>
            <li>Community ambassadors at events; partner with XRPL meetups and crypto-friendly merchants</li>
            <li>Document learnings and best practices from Knightschicken deployment</li>
          </ul>
        </div>
      </Section>

      <Section title="Impact" eyebrow="Outcomes">
        <ul className="list-disc list-inside text-neutral-300 space-y-1">
          <li>Bring XRPL to cash-dominant environments.</li>
          <li>Demonstrate resilient payments for disaster recovery scenarios.</li>
          <li>Open reference implementation for broader adoption.</li>
        </ul>
      </Section>

      <div className="text-center">
        <Link href="/milestones" className="btn btn-primary">See Milestones / Budget</Link>
      </div>
    </div>
  );
}
