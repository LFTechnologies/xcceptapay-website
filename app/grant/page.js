import Section from "../../components/Section";
import Link from "next/link";

export const metadata = { title: "XcceptaPay — Grant Overview" };

export default function Grant() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-semibold">XRPL Grants — Rolling Application</h1>
      <p className="text-neutral-400">This page mirrors the unified form fields to simplify reviewer evaluation.</p>

      <Section title="Problem" eyebrow="Context">
        <p className="text-neutral-300">
          Mobile vendors and peer-to-peer sellers often operate with unreliable connectivity. Existing crypto
          payment flows assume stable internet. This excludes food trucks, festivals, remote communities, and
          field operations that need resilient, low-friction payments.
        </p>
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
        <ul className="list-disc list-inside text-neutral-300 space-y-1">
          <li>Pilot with food trucks & vending (San Diego/LA corridor).</li>
          <li>SDK for hardware vendors + Merchant Portal (analytics, receipts).</li>
          <li>Community ambassadors at events; partner with XRPL meetups.</li>
        </ul>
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
