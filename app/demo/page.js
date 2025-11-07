"use client";
import { useState } from "react";
import { Bluetooth, Check, Send, Wallet, TruckIcon, User, ShoppingBag } from "lucide-react";

export default function Demo() {
  const [stage, setStage] = useState(0);
  const stages = [
    {
      title: "Customer orders at Knightschicken truck",
      desc: "Customer orders 2 chicken sandwiches and fries. Total: $24.99 (≈ 25 XRP). Opens XcceptaPay wallet on phone.",
      icon: <TruckIcon className="size-4" />
    },
    {
      title: "BLE broadcast initiated",
      desc: "Customer's wallet broadcasts payment intent via Bluetooth. No internet required. Merchant POS scans for nearby payment intents.",
      icon: <Bluetooth className="size-4" />
    },
    {
      title: "Merchant receives intent",
      desc: "Knightschicken POS device detects the payment intent, displays order details and customer wallet address for verification.",
      icon: <ShoppingBag className="size-4" />
    },
    {
      title: "Customer confirms & signs",
      desc: "Customer verifies amount (25 XRP) and merchant address on their phone. Transaction signed locally with private key that never leaves device.",
      icon: <Wallet className="size-4" />
    },
    {
      title: "Receipt & queue for settlement",
      desc: "Both devices save the signed transaction and generate human-readable receipt. When connectivity returns, transaction auto-submits to XRPL.",
      icon: <Check className="size-4" />
    },
  ];
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Interactive Demo</h1>
      <p className="text-neutral-400">
        Simulated real-world payment flow at Knightschicken food truck. This demo shows how XcceptaPay enables
        offline XRPL transactions via Bluetooth Low Energy.
      </p>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="card p-4 bg-cyan-500/10 border-cyan-500/20">
          <div className="flex items-center gap-2 mb-2">
            <User className="size-5 text-cyan-400" />
            <h3 className="font-semibold">Customer</h3>
          </div>
          <p className="text-neutral-400 text-sm">Sarah is buying lunch from Knightschicken food truck at an outdoor festival with no cellular service.</p>
        </div>
        <div className="card p-4 bg-blue-500/10 border-blue-500/20">
          <div className="flex items-center gap-2 mb-2">
            <TruckIcon className="size-5 text-blue-400" />
            <h3 className="font-semibold">Merchant</h3>
          </div>
          <p className="text-neutral-400 text-sm">Knightschicken food truck operating at a festival. WiFi and cellular are unreliable but XcceptaPay still works.</p>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold mb-4">Payment Flow Steps</h3>
        <ol className="space-y-3">
          {stages.map((s, i) => (
            <li key={i} className={`p-4 rounded-xl border transition-all ${
              i === stage ? "border-cyan-500 bg-cyan-500/10" :
              i < stage ? "border-green-500 bg-green-500/5" :
              "border-neutral-800"
            }`}>
              <div className="flex items-center gap-2 mb-2">
                <span className={`badge ${i <= stage ? "bg-cyan-500 text-black" : "bg-neutral-800"}`}>
                  {i+1}
                </span>
                <div className="flex items-center gap-2">
                  {s.icon}
                  <h4 className="font-semibold">{s.title}</h4>
                </div>
                {i < stage && <Check className="size-5 text-green-400 ml-auto" />}
                {i === stage && <span className="ml-auto text-cyan-400 text-sm font-medium">Current</span>}
              </div>
              <p className="text-neutral-400 text-sm ml-8">{s.desc}</p>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex items-center gap-3">
          <button
            disabled={stage===0}
            onClick={()=>setStage(stage-1)}
            className="btn btn-outline disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Back
          </button>
          <button
            disabled={stage===stages.length-1}
            onClick={()=>setStage(stage+1)}
            className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {stage===stages.length-2 ? "Finish" : "Next Step"}
          </button>
          {stage > 0 && (
            <button onClick={()=>setStage(0)} className="btn btn-outline ml-auto">
              Reset Demo
            </button>
          )}
        </div>
      </div>

      <div className="card p-6 bg-neutral-900">
        <h3 className="font-semibold mb-3">Key Benefits Demonstrated</h3>
        <ul className="grid md:grid-cols-2 gap-3 text-sm text-neutral-300">
          <li className="flex items-start gap-2">
            <Check className="size-4 text-green-400 mt-0.5" />
            <span><strong>No Internet Required:</strong> Transaction happens entirely over Bluetooth</span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="size-4 text-green-400 mt-0.5" />
            <span><strong>Private Keys Never Leave Device:</strong> Signing happens locally</span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="size-4 text-green-400 mt-0.5" />
            <span><strong>Instant Receipt:</strong> Both parties get proof immediately</span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="size-4 text-green-400 mt-0.5" />
            <span><strong>Auto-Settlement:</strong> Syncs to XRPL when connectivity returns</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
