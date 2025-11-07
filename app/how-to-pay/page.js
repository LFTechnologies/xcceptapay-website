import Link from "next/link";
import { Smartphone, Download, Wallet, Bluetooth, QrCode, CheckCircle, TruckIcon } from "lucide-react";
import Section from "../../components/Section";

export const metadata = { title: "How to Pay with XRP at Knightschicken" };

export default function HowToPayPage() {
  return (
    <div className="space-y-12">
      <header className="text-center py-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-4">
          <Wallet className="size-4 text-cyan-400" />
          <span className="text-sm text-cyan-400 font-medium">For Customers</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          How to Pay with XRP<br />at Knightschicken
        </h1>
        <p className="mt-4 text-neutral-400 max-w-2xl mx-auto">
          Pay for your food truck order with cryptocurrency — no internet required!
          Follow these simple steps to make your first XcceptaPay transaction.
        </p>
      </header>

      <Section title="Quick Start Guide" eyebrow="Get Started in 3 Steps">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="card p-6 text-center">
            <div className="size-16 rounded-full bg-cyan-500/20 flex items-center justify-center mx-auto mb-4">
              <Download className="size-8 text-cyan-400" />
            </div>
            <h3 className="text-xl font-bold mb-2">1. Get the App</h3>
            <p className="text-neutral-400 text-sm mb-4">
              Download the XcceptaPay wallet app for iOS or Android. Free and open source.
            </p>
            <div className="flex flex-col gap-2">
              <button className="btn btn-sm btn-outline" disabled>
                📱 iOS App Store (Coming Soon)
              </button>
              <button className="btn btn-sm btn-outline" disabled>
                🤖 Google Play (Coming Soon)
              </button>
            </div>
          </div>

          <div className="card p-6 text-center">
            <div className="size-16 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-4">
              <Wallet className="size-8 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold mb-2">2. Add XRP</h3>
            <p className="text-neutral-400 text-sm mb-4">
              Fund your wallet with XRP from an exchange or receive from a friend.
            </p>
            <ul className="text-neutral-300 text-sm space-y-1 text-left">
              <li>• Buy XRP on Coinbase, Kraken, etc.</li>
              <li>• Transfer to your XcceptaPay wallet</li>
              <li>• Keep a small balance for food purchases</li>
            </ul>
          </div>

          <div className="card p-6 text-center">
            <div className="size-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
              <Bluetooth className="size-8 text-green-400" />
            </div>
            <h3 className="text-xl font-bold mb-2">3. Pay at Truck</h3>
            <p className="text-neutral-400 text-sm mb-4">
              Enable Bluetooth, open your wallet, and tap to pay. Works offline!
            </p>
            <ul className="text-neutral-300 text-sm space-y-1 text-left">
              <li>• Order your food</li>
              <li>• Open XcceptaPay app</li>
              <li>• Confirm payment via Bluetooth</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section title="Detailed Payment Flow" eyebrow="Step-by-Step">
        <div className="space-y-4">
          <div className="card p-6 border-l-4 border-l-cyan-500">
            <div className="flex items-start gap-4">
              <div className="size-10 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                <span className="font-bold text-cyan-400">1</span>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
                  <TruckIcon className="size-5" />
                  Place Your Order
                </h4>
                <p className="text-neutral-400 text-sm">
                  Visit the Knightschicken food truck and place your order. Tell the cashier you'd like to
                  pay with XRP via XcceptaPay. They'll provide you with the total amount in XRP.
                </p>
              </div>
            </div>
          </div>

          <div className="card p-6 border-l-4 border-l-blue-500">
            <div className="flex items-start gap-4">
              <div className="size-10 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                <span className="font-bold text-blue-400">2</span>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
                  <Bluetooth className="size-5" />
                  Enable Bluetooth & Open Wallet
                </h4>
                <p className="text-neutral-400 text-sm mb-3">
                  Make sure Bluetooth is enabled on your phone. Open the XcceptaPay wallet app and navigate
                  to the "Pay" section. The app will automatically scan for nearby payment requests.
                </p>
                <div className="bg-neutral-900 p-3 rounded-lg text-sm text-neutral-300">
                  <strong className="text-cyan-400">Note:</strong> No internet connection is required! The payment
                  happens entirely over Bluetooth Low Energy (BLE).
                </div>
              </div>
            </div>
          </div>

          <div className="card p-6 border-l-4 border-l-purple-500">
            <div className="flex items-start gap-4">
              <div className="size-10 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                <span className="font-bold text-purple-400">3</span>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
                  <QrCode className="size-5" />
                  Review Payment Details
                </h4>
                <p className="text-neutral-400 text-sm mb-3">
                  Your wallet will detect the merchant's payment request. Review the following details on your screen:
                </p>
                <ul className="space-y-2 text-neutral-300 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="size-4 text-green-400 mt-0.5" />
                    <span><strong>Merchant:</strong> Knightschicken Food Truck</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="size-4 text-green-400 mt-0.5" />
                    <span><strong>Amount:</strong> e.g., 25 XRP (≈ $24.99)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="size-4 text-green-400 mt-0.5" />
                    <span><strong>Merchant Wallet:</strong> Verify the address matches what's displayed at the truck</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="card p-6 border-l-4 border-l-green-500">
            <div className="flex items-start gap-4">
              <div className="size-10 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                <span className="font-bold text-green-400">4</span>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
                  <Wallet className="size-5" />
                  Confirm & Sign Transaction
                </h4>
                <p className="text-neutral-400 text-sm mb-3">
                  If everything looks correct, tap "Confirm Payment." Your phone will sign the transaction
                  locally using your private key (which never leaves your device).
                </p>
                <div className="bg-neutral-900 p-3 rounded-lg text-sm text-neutral-300">
                  <strong className="text-green-400">Security:</strong> Your private key stays on your phone.
                  Only the signed transaction is transmitted via Bluetooth.
                </div>
              </div>
            </div>
          </div>

          <div className="card p-6 border-l-4 border-l-yellow-500">
            <div className="flex items-start gap-4">
              <div className="size-10 rounded-full bg-yellow-500/20 flex items-center justify-center flex-shrink-0">
                <span className="font-bold text-yellow-400">5</span>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
                  <CheckCircle className="size-5" />
                  Receive Receipt & Enjoy!
                </h4>
                <p className="text-neutral-400 text-sm mb-3">
                  Both you and the merchant will receive an instant digital receipt. The transaction will be
                  automatically submitted to the XRPL network when either device regains internet connectivity.
                </p>
                <div className="bg-neutral-900 p-3 rounded-lg text-sm text-neutral-300">
                  Your receipt includes the transaction ID, timestamp, amount, and merchant details. You can
                  view it anytime in your wallet's transaction history.
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Frequently Asked Questions" eyebrow="FAQs">
        <div className="space-y-4">
          <div className="card p-4">
            <h4 className="font-semibold mb-2">Do I need internet to pay?</h4>
            <p className="text-neutral-400 text-sm">
              No! That's the magic of XcceptaPay. Payments happen entirely over Bluetooth. The transaction
              is queued and will sync to the XRPL network automatically when you or the merchant regain connectivity.
            </p>
          </div>
          <div className="card p-4">
            <h4 className="font-semibold mb-2">Is it safe?</h4>
            <p className="text-neutral-400 text-sm">
              Yes. Your private key never leaves your device. All signing happens locally. Only the signed
              transaction (not your keys) is transmitted via Bluetooth. XcceptaPay uses the same security
              standards as the XRPL network.
            </p>
          </div>
          <div className="card p-4">
            <h4 className="font-semibold mb-2">What if the transaction fails to sync?</h4>
            <p className="text-neutral-400 text-sm">
              XcceptaPay has built-in retry logic and conflict resolution. If your phone can't reach the
              internet, it will keep trying until it succeeds. You can also manually retry from your
              transaction history.
            </p>
          </div>
          <div className="card p-4">
            <h4 className="font-semibold mb-2">Can I get a refund?</h4>
            <p className="text-neutral-400 text-sm">
              Like any crypto transaction, XRP payments are final once confirmed on-ledger. However, merchants
              can issue refunds by sending XRP back to your wallet. Talk to Knightschicken staff if you have
              an issue with your order.
            </p>
          </div>
          <div className="card p-4">
            <h4 className="font-semibold mb-2">How much does it cost?</h4>
            <p className="text-neutral-400 text-sm">
              XRPL transaction fees are typically less than $0.01 USD. There are no percentage-based fees,
              no merchant fees, and no hidden charges. What you see is what you pay.
            </p>
          </div>
        </div>
      </Section>

      <div className="card p-8 text-center bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/20">
        <h3 className="text-2xl font-bold mb-4">Ready to Pay with Crypto?</h3>
        <p className="text-neutral-400 max-w-2xl mx-auto mb-6">
          Visit Knightschicken food truck and experience the future of offline payments.
          Fast, secure, and works anywhere — no internet required.
        </p>
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <Link href="/business" className="btn btn-primary">
            <TruckIcon className="size-4" /> Find Our Truck
          </Link>
          <Link href="/demo" className="btn btn-outline">
            See Demo
          </Link>
        </div>
      </div>
    </div>
  );
}
