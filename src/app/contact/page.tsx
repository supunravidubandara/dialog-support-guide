import { PhoneCall, Radio, Globe } from "lucide-react";

const CHANNELS = [
  {
    icon: Radio,
    title: "USSD Self-Help",
    lines: ["#679# — Dialog TV rescan", "#678# — Broadband & data"],
  },
  {
    icon: PhoneCall,
    title: "Hotlines",
    lines: ["1777 — Mobile, Broadband & DTV", "011 710 0100 — Fixed Line"],
  },
  {
    icon: Globe,
    title: "Online",
    lines: ["MyDialog app", "dialog.lk"],
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="mx-auto max-w-4xl px-4 py-16">
        <p className="text-sm font-semibold text-slate-500">Contact Us</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">
          Reach official support
        </h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          For account-specific billing, line faults, or technician dispatches,
          use these official Dialog channels.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {CHANNELS.map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.title}
                className="rounded-xl border bg-white p-5 shadow-sm"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white">
                  <Icon className="h-4 w-4" />
                </span>
                <p className="mt-3 font-semibold">{c.title}</p>
                <div className="mt-1 space-y-1 text-sm text-slate-600">
                  {c.lines.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}