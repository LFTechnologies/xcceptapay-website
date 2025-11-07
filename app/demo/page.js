"use client";
import { useState } from "react";
import { Bluetooth, Check, Send, Wallet } from "lucide-react";

export default function Demo() {
  const [stage, setStage] = useState(0);
  const stages = [
    { title: "Payer opens app", desc: "Wallet loaded; ready to broadcast payment intent." },
    { title: "BLE broadcast", desc: "Device advertises an unsigned payment intent." },
    { title: "Payee scans", desc: "Payee detects intent and displays invoice preview." },
    { title: "Payer signs", desc: "On-device signing occurs; payload remains local." },
    { title: "Receipt", desc: "Human-readable receipt saved; settlement pending until online." },
  ];
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Interactive Demo</h1>
      <p className="text-neutral-400">Simulated BLE payment flow for grant reviewers.</p>

      <div className="card p-6">
        <ol className="space-y-3">
          {stages.map((s, i) => (
            <li key={i} className={`p-3 rounded-xl border ${i <= stage ? "border-green-500" : "border-neutral-800"}`}>
              <div className="flex items-center gap-2">
                <span className="badge">{i+1}</span>
                <h4 className="font-semibold">{s.title}</h4>
                {i < stage && <Check className="size-4 text-green-400" />}
              </div>
              <p className="text-neutral-400 text-sm mt-1">{s.desc}</p>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex items-center gap-3">
          <button disabled={stage===0} onClick={()=>setStage(stage-1)} className="btn btn-outline">Back</button>
          <button disabled={stage===stages.length-1} onClick={()=>setStage(stage+1)} className="btn btn-primary">
            {stage===stages.length-2 ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}
