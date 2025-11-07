import Section from "../../components/Section";

export const metadata = { title: "XcceptaPay — Milestones" };

const rows = [
  { date: "Nov 2025", deliverable: "M1: BLE protocol v0.1 + Android POC", budget: "$15,000" },
  { date: "Dec 2025", deliverable: "M2: iOS POC + offline queue + receipts", budget: "$20,000" },
  { date: "Jan 2026", deliverable: "M3: XRPL settlement service + retry policy", budget: "$25,000" },
  { date: "Feb 2026", deliverable: "M4: Merchant Portal (alpha) + pilot", budget: "$25,000" },
  { date: "Mar 2026", deliverable: "M5: SDK + documentation + test vectors", budget: "$15,000" },
];

export default function Milestones() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-semibold">Milestones & Budget</h1>
      <Section title="Grant Milestone Table" eyebrow="Plan">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-neutral-400">
              <tr>
                <th className="py-2 pr-4">Date</th>
                <th className="py-2 pr-4">Deliverable</th>
                <th className="py-2 pr-4">Budget</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-t border-neutral-800">
                  <td className="py-2 pr-4">{r.date}</td>
                  <td className="py-2 pr-4">{r.deliverable}</td>
                  <td className="py-2 pr-4">{r.budget}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </div>
  );
}
