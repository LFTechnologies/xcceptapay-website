import Link from "next/link";
import { TruckIcon, Smartphone, Users, MapPin, Zap, ArrowRight } from "lucide-react";
import Section from "../../components/Section";

export default function BusinessPage() {
  return (
    <div className="space-y-12">
      <header className="text-center py-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-4">
          <TruckIcon className="size-4 text-cyan-400" />
          <span className="text-sm text-cyan-400 font-medium">Our Pilot Business</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Knightschicken:<br />Where XcceptaPay Meets Reality
        </h1>
        <p className="mt-4 text-neutral-400 max-w-2xl mx-auto">
          We're not just building payment technology in a vacuum. Knightschicken is our real-world food truck business
          with a full mobile ordering and delivery platform — the perfect proving ground for offline XRPL payments.
        </p>
      </header>

      <Section title="Our Business Platform" eyebrow="Real-World Infrastructure">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="card p-6">
            <TruckIcon className="size-10 text-cyan-400 mb-4" />
            <h3 className="text-xl font-bold mb-3">Knightschicken Food Truck</h3>
            <p className="text-neutral-400 mb-4">
              Our mobile food service operates at festivals, events, street corners, and private bookings.
              We serve high-quality chicken and sides to customers on the move — but often in locations with
              poor or zero internet connectivity.
            </p>
            <ul className="space-y-2 text-neutral-300 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">•</span>
                <span>Mobile point-of-sale operations</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">•</span>
                <span>Event and festival catering</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">•</span>
                <span>Street food service in high-traffic areas</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">•</span>
                <span>Private bookings and corporate events</span>
              </li>
            </ul>
          </div>

          <div className="card p-6">
            <Smartphone className="size-10 text-cyan-400 mb-4" />
            <h3 className="text-xl font-bold mb-3">Delivery & Ordering Platform</h3>
            <p className="text-neutral-400 mb-4">
              Like major delivery apps (Grubhub, DoorDash), our platform enables customers to order from
              their phones, track deliveries, and manage payments — all integrated with our food truck operations.
            </p>
            <ul className="space-y-2 text-neutral-300 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">•</span>
                <span>Mobile app for iOS and Android</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">•</span>
                <span>Real-time order tracking</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">•</span>
                <span>Digital menu and customization</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">•</span>
                <span>Customer loyalty and rewards</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 p-6 card bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/20">
          <div className="flex items-start gap-4">
            <div className="size-12 rounded-xl bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
              <Zap className="size-6 text-cyan-400" />
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-2">Open Source Platform</h4>
              <p className="text-neutral-400 mb-4">
                Our Knightschicken delivery platform is built with modern web and mobile technologies. We're committed
                to open-source development and sharing our learnings with the community.
              </p>
              <a
                href="https://github.com/LFTechnologies/Lucius_Fox_Technologies_Online"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline inline-flex items-center gap-2"
              >
                View Platform Repository <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </Section>

      <Section title="The Problem We're Solving" eyebrow="Why XcceptaPay Exists">
        <div className="space-y-6">
          <div className="card p-6 border-l-4 border-l-red-500">
            <h3 className="text-xl font-bold mb-3 text-red-400">Current Payment Challenges</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-2">No Internet = No Digital Payments</h4>
                <p className="text-neutral-400 text-sm">
                  At festivals, street corners, and parking lots, cellular and WiFi are unreliable or nonexistent.
                  Traditional payment processors (Square, Stripe, PayPal) require constant connectivity.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">High Processing Fees</h4>
                <p className="text-neutral-400 text-sm">
                  Credit card processors charge 2.5-3.5% per transaction, eating into already-thin margins
                  for small food businesses.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Slow Settlement Times</h4>
                <p className="text-neutral-400 text-sm">
                  Traditional payment processors take 1-3 business days to settle funds. For small businesses,
                  cash flow delays can be critical.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Cash-Only Isn't Sustainable</h4>
                <p className="text-neutral-400 text-sm">
                  Customers increasingly don't carry cash. Being cash-only means losing sales, dealing with
                  change, and security risks from carrying large amounts of cash.
                </p>
              </div>
            </div>
          </div>

          <div className="card p-6 border-l-4 border-l-cyan-500">
            <h3 className="text-xl font-bold mb-3 text-cyan-400">XcceptaPay Solution</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-2">✓ Works Completely Offline</h4>
                <p className="text-neutral-400 text-sm">
                  Bluetooth Low Energy (BLE) enables wallet-to-wallet transactions without any internet connection.
                  Transactions sync to XRPL automatically when connectivity returns.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">✓ Near-Zero Transaction Fees</h4>
                <p className="text-neutral-400 text-sm">
                  XRPL transactions cost fractions of a penny. No percentage-based fees, no monthly minimums,
                  no merchant account fees.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">✓ Instant Settlement</h4>
                <p className="text-neutral-400 text-sm">
                  XRPL settles in 3-5 seconds once online. No waiting days for payment processors to release funds.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">✓ Tap into Crypto Economy</h4>
                <p className="text-neutral-400 text-sm">
                  Accept XRP and other XRPL-based currencies. Attract crypto-savvy customers and participate
                  in the growing decentralized economy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Integration Architecture" eyebrow="How It All Fits Together">
        <div className="card p-8 bg-neutral-900">
          <pre className="text-neutral-300 text-sm overflow-x-auto">
{`┌─────────────────────────────────────────────────────────────────────┐
│                      KNIGHTSCHICKEN PLATFORM                        │
│  (Delivery App, Menu Management, Customer Orders, Driver Routing)  │
└────────────────────────┬────────────────────────────────────────────┘
                         │
                         │ Integrates with
                         ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        XCCEPTAPAY PAYMENT LAYER                     │
│                                                                     │
│  ┌─────────────────┐         ┌──────────────────┐                 │
│  │  Customer Wallet│◄───BLE──►│  Merchant Wallet │                 │
│  │   (Mobile App)  │  Offline │   (Truck POS)    │                 │
│  └─────────────────┘          └──────────────────┘                 │
│           │                            │                            │
│           │ When Online                │ When Online                │
│           ▼                            ▼                            │
│  ┌──────────────────────────────────────────────────────┐          │
│  │              XRPL (XRP Ledger Network)               │          │
│  │        • On-Ledger Settlement                        │          │
│  │        • Transaction History                         │          │
│  │        • Conflict Resolution                         │          │
│  └──────────────────────────────────────────────────────┘          │
└─────────────────────────────────────────────────────────────────────┘`}
          </pre>
        </div>
        <div className="mt-6 grid md:grid-cols-3 gap-4">
          <div className="card p-4">
            <h4 className="font-semibold mb-2">Step 1: Order Placed</h4>
            <p className="text-neutral-400 text-sm">
              Customer orders through Knightschicken app or at truck in person.
            </p>
          </div>
          <div className="card p-4">
            <h4 className="font-semibold mb-2">Step 2: Offline Payment</h4>
            <p className="text-neutral-400 text-sm">
              XcceptaPay enables BLE-based XRP payment, even without internet.
            </p>
          </div>
          <div className="card p-4">
            <h4 className="font-semibold mb-2">Step 3: Auto-Settlement</h4>
            <p className="text-neutral-400 text-sm">
              When connectivity returns, transaction syncs to XRPL automatically.
            </p>
          </div>
        </div>
      </Section>

      <Section title="Deployment Timeline" eyebrow="Pilot Roadmap">
        <div className="space-y-4">
          <div className="card p-6 border-l-4 border-l-cyan-500">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold">Phase 1: Core Development</h4>
              <span className="badge">Q4 2025</span>
            </div>
            <p className="text-neutral-400 text-sm">
              Build XcceptaPay SDK, BLE protocol, and basic wallet functionality. Integrate with Knightschicken platform.
            </p>
          </div>
          <div className="card p-6 border-l-4 border-l-blue-500">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold">Phase 2: Internal Testing</h4>
              <span className="badge">Q1 2026</span>
            </div>
            <p className="text-neutral-400 text-sm">
              Deploy to Knightschicken food truck for internal team testing. Refine UX, fix bugs, optimize offline sync.
            </p>
          </div>
          <div className="card p-6 border-l-4 border-l-purple-500">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold">Phase 3: Customer Pilot</h4>
              <span className="badge">Q2 2026</span>
            </div>
            <p className="text-neutral-400 text-sm">
              Invite select customers to pay with XRP via XcceptaPay. Gather feedback and iterate on user experience.
            </p>
          </div>
          <div className="card p-6 border-l-4 border-l-green-500">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold">Phase 4: Public Launch</h4>
              <span className="badge">Q3 2026</span>
            </div>
            <p className="text-neutral-400 text-sm">
              Full public rollout. Open-source SDK for other mobile vendors. Expand to additional food trucks and retailers.
            </p>
          </div>
        </div>
      </Section>

      <div className="card p-8 text-center bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/20">
        <h3 className="text-2xl font-bold mb-4">Real Business. Real Tech. Real Impact.</h3>
        <p className="text-neutral-400 max-w-2xl mx-auto mb-6">
          By building XcceptaPay for our own Knightschicken food truck, we ensure the technology solves real problems
          for real customers. This isn't a theoretical project — it's the payment infrastructure we need to grow our business.
        </p>
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <Link href="/grant" className="btn btn-primary">View Grant Proposal</Link>
          <Link href="/docs/architecture" className="btn btn-outline">Technical Architecture</Link>
          <Link href="/demo" className="btn btn-outline">Interactive Demo</Link>
        </div>
      </div>
    </div>
  );
}
