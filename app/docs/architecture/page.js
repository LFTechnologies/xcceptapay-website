import Section from "../../../components/Section";

export const metadata = { title: "XcceptaPay — Architecture" };

export default function Architecture() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-semibold">Technical Architecture</h1>
      <Section title="High-level Design" eyebrow="Spec">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold mb-2">BLE Protocol</h4>
            <ul className="list-disc list-inside text-neutral-300 space-y-1">
              <li>Advertising packet includes app ID, version, and minimal payload hash.</li>
              <li>GATT service exposes encrypted characteristics for handshake and ack.</li>
              <li>Payloads are signed; no seed or private key ever transmitted.</li>
            </ul>
            <h4 className="font-semibold mb-2 mt-4">Offline-first Ledger Sync</h4>
            <ul className="list-disc list-inside text-neutral-300 space-y-1">
              <li>Local queue with idempotency keys and conflict detection.</li>
              <li>Backoff & retry policy for XRPL submission.</li>
              <li>Receipts stored locally; optional cloud export.</li>
            </ul>
          </div>
          <pre className="card p-4 overflow-auto text-sm leading-6">
{` ┌─────────────────────────────┐
 │        Mobile Device        │
 │  ┌───────────────────────┐  │
 │  │   Wallet (XRPL)       │  │  Keys generated & stored locally
 │  └───────────────────────┘  │
 │  ┌───────────────────────┐  │
 │  │   BLE Handshake       │◄─┼── Minimal signed payloads
 │  └───────────────────────┘  │
 │  ┌───────────────────────┐  │
 │  │   Tx Queue & Sync     │──┼──▶ XRPL when online
 │  └───────────────────────┘  │
 └─────────────────────────────┘`}
          </pre>
        </div>
      </Section>

      <Section title="Security Model" eyebrow="Keys & Signing">
        <ul className="list-disc list-inside text-neutral-300 space-y-1">
          <li>Keygen: on-device, BIP39 or XRPL-compatible seed derivation.</li>
          <li>Signing: transactions signed locally via xrpl-py/xrpl4j/native libs.</li>
          <li>Compromise window reduced by keeping secrets off the wire.</li>
        </ul>
      </Section>

      <Section title="Roadmap & Integrations" eyebrow="Future">
        <ul className="list-disc list-inside text-neutral-300 space-y-1">
          <li>Vendor SDKs for vending machines & kiosks.</li>
          <li>Merchant portal: receipts, analytics, settlement tracking.</li>
          <li>Open test vectors & protocol conformance suite.</li>
        </ul>
      </Section>
    </div>
  );
}
