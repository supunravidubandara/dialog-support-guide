"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  Smartphone,
  Hash,
  Globe,
  Package,
  Copy,
  Check,
  Send,
  CheckCircle2,
  Circle,
  Info,
  Power,
  PowerOff,
  LifeBuoy,
} from "lucide-react";
import {
  ACTIVATION_METHODS,
  BEFORE_YOU_START,
  TROUBLE_AFTER_ACTIVATION,
  type MethodId,
} from "@/data/channel-activation";
import { Input } from "@/components/ui/input";

const ICONS: Record<MethodId, React.ComponentType<{ className?: string }>> = {
  sms: MessageSquare,
  app: Smartphone,
  ussd: Hash,
  web: Globe,
  packs: Package,
};

function SmsBuilder() {
  const [action, setAction] = useState<"ON" | "OFF">("ON");
  const [network, setNetwork] = useState<"dialog" | "other">("dialog");
  const [account, setAccount] = useState("");
  const [channel, setChannel] = useState("");
  const [copied, setCopied] = useState(false);

  const dest = network === "dialog" ? "679" : "0770679679";
  const destLabel = network === "dialog" ? "679" : "0770 679 679";
  const ready = account.trim() !== "" && channel.trim() !== "";
  const message = `${action} ${account.trim() || "<account no>"} ${
    channel.trim() || "<channel no>"
  }`;

  const copy = async () => {
    await navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-5">
      <p className="flex items-center gap-2 text-sm font-semibold text-amber-800">
        <Send className="h-4 w-4" /> SMS builder
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {(["ON", "OFF"] as const).map((a) => (
          <button
            key={a}
            onClick={() => setAction(a)}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${
              action === a
                ? "bg-slate-900 text-white"
                : "bg-white text-slate-600 ring-1 ring-slate-200"
            }`}
          >
            {a === "ON" ? (
              <Power className="h-3.5 w-3.5" />
            ) : (
              <PowerOff className="h-3.5 w-3.5" />
            )}
            {a === "ON" ? "Activate" : "Deactivate"}
          </button>
        ))}
        <span className="mx-1 hidden w-px bg-slate-200 sm:block" />
        {(
          [
            ["dialog", "Dialog mobile"],
            ["other", "Other network"],
          ] as const
        ).map(([v, l]) => (
          <button
            key={v}
            onClick={() => setNetwork(v)}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
              network === v
                ? "bg-amber-500 text-white"
                : "bg-white text-slate-600 ring-1 ring-slate-200"
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="text-xs font-semibold text-slate-600">
          Dialog TV account number
          <Input
            value={account}
            onChange={(e) => setAccount(e.target.value.replace(/\s/g, ""))}
            inputMode="numeric"
            placeholder="e.g. 1234567890"
            className="mt-1 bg-white"
          />
        </label>
        <label className="text-xs font-semibold text-slate-600">
          Channel number
          <Input
            value={channel}
            onChange={(e) => setChannel(e.target.value.replace(/\s/g, ""))}
            inputMode="numeric"
            placeholder="e.g. 114"
            className="mt-1 bg-white"
          />
        </label>
      </div>

      <div className="mt-5 rounded-xl bg-slate-900 p-4">
        <p className="text-xs text-slate-400">Send to {destLabel}</p>
        <motion.p
          key={message}
          initial={{ opacity: 0.4, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1 font-mono text-lg font-bold break-all text-amber-300"
        >
          {message}
        </motion.p>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          onClick={copy}
          disabled={!ready}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
        >
          {copied ? (
            <Check className="h-4 w-4" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
          {copied ? "Copied" : "Copy message"}
        </button>
        <a
          href={ready ? `sms:${dest}?body=${encodeURIComponent(message)}` : undefined}
          aria-disabled={!ready}
          className={`inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white ${
            ready ? "" : "pointer-events-none opacity-40"
          }`}
        >
          <Send className="h-4 w-4" /> Open in messages
        </a>
      </div>
    </div>
  );
}

function Preflight() {
  const [done, setDone] = useState<boolean[]>(() =>
    BEFORE_YOU_START.map(() => false)
  );
  const count = done.filter(Boolean).length;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">Before you start</p>
        <span className="text-xs text-slate-500">
          {count}/{BEFORE_YOU_START.length}
        </span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
        <motion.div
          className="h-full bg-emerald-500"
          animate={{ width: `${(count / BEFORE_YOU_START.length) * 100}%` }}
        />
      </div>
      <ul className="mt-3 space-y-2">
        {BEFORE_YOU_START.map((s, i) => (
          <li key={i}>
            <button
              onClick={() =>
                setDone((d) => d.map((v, j) => (j === i ? !v : v)))
              }
              className="flex w-full items-start gap-2.5 text-left text-sm text-slate-700"
            >
              {done[i] ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" />
              )}
              <span className={done[i] ? "line-through opacity-60" : ""}>
                {s}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ChannelActivation() {
  const [active, setActive] = useState<MethodId>("sms");
  const method = ACTIVATION_METHODS.find((m) => m.id === active)!;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-2">
        <Preflight />
        <SmsBuilder />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <p className="text-sm font-semibold">Choose your method</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {ACTIVATION_METHODS.map((m) => {
            const Icon = ICONS[m.id];
            const on = active === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setActive(m.id)}
                className="relative flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium"
              >
                {on && (
                  <motion.span
                    layoutId="method-pill"
                    className="absolute inset-0 rounded-full bg-slate-900"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span
                  className={`relative flex items-center gap-1.5 ${
                    on ? "text-white" : "text-slate-600"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {m.label}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={method.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="mt-5"
          >
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-bold">{method.label}</h3>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                {method.difficulty}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-600">{method.tagline}</p>

            <ol className="mt-4 space-y-3">
              {method.steps.map((s, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex gap-3"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 text-sm text-slate-700">{s}</span>
                </motion.li>
              ))}
            </ol>

            {method.note && (
              <p className="mt-4 flex gap-2 rounded-lg border border-cyan-200 bg-cyan-50 p-3 text-sm text-cyan-900">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                {method.note}
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <LifeBuoy className="h-4 w-4 text-slate-500" /> Channel still not
          working?
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {TROUBLE_AFTER_ACTIVATION.map((t) => (
            <div key={t.problem} className="rounded-xl bg-slate-50 p-3">
              <p className="text-sm font-semibold">{t.problem}</p>
              <p className="mt-1 text-xs text-slate-600">{t.fix}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}