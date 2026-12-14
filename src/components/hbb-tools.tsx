"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Copy,
  Check,
  ArrowLeft,
  RotateCcw,
  ChevronRight,
  CheckCircle2,
  Circle,
  PhoneCall,
  Signal,
  ChevronDown,
  ExternalLink,
  Gauge,
} from "lucide-react";
import {
  HBB_USSD,
  BALANCE_METHODS,
  SIGNAL_ADVICE,
  ROUTER_LOGIN_STEPS,
  SLOW_CHECKS,
  HBB_FAQ,
  HBB_WIZARD,
} from "@/data/hbb";
import { Input } from "@/components/ui/input";

function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 1600);
  };
  return { copied, copy };
}

export function QuickCodes() {
  const { copied, copy } = useCopy();
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {HBB_USSD.map((c, i) => (
        <motion.div
          key={c.id}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.07 }}
          className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
        >
          <p className="text-xs font-semibold text-slate-500">{c.label}</p>
          <div className="mt-2 flex items-center justify-between rounded-lg bg-slate-900 px-3 py-2">
            <span className="font-mono text-lg font-bold text-cyan-300">
              {c.code}
            </span>
            <button
              onClick={() => copy(c.code, c.id)}
              aria-label="Copy code"
              className="rounded-md bg-white/10 p-1.5 text-white"
            >
              {copied === c.id ? (
                <Check className="h-4 w-4" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </button>
          </div>
          <p className="mt-2 text-xs text-slate-600">{c.description}</p>
        </motion.div>
      ))}
    </div>
  );
}

export function Diagnosis() {
  const [path, setPath] = useState<string[]>(["start"]);
  const node = HBB_WIZARD[path[path.length - 1]];
  const [ticks, setTicks] = useState<Record<string, boolean[]>>({});

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          {path.map((_, i) => (
            <motion.span
              key={i}
              layout
              className={`h-1.5 rounded-full ${
                i === path.length - 1 ? "w-7 bg-cyan-500" : "w-3 bg-cyan-200"
              }`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setPath((p) => (p.length > 1 ? p.slice(0, -1) : p))}
            disabled={path.length === 1}
            className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-600 ring-1 ring-slate-200 disabled:opacity-30"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back
          </button>
          <button
            onClick={() => setPath(["start"])}
            className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-600 ring-1 ring-slate-200"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Restart
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={node.id}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.2 }}
          className="mt-6"
        >
          {node.type === "question" ? (
            <>
              <h3 className="text-xl font-bold">{node.question}</h3>
              <div className="mt-5 grid gap-3">
                {node.options.map((o, i) => (
                  <motion.button
                    key={o.label}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setPath((p) => [...p, o.next])}
                    className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3.5 text-left text-sm font-medium hover:border-cyan-300 hover:bg-cyan-50"
                  >
                    {o.label}
                    <ChevronRight className="h-4 w-4 text-slate-400" />
                  </motion.button>
                ))}
              </div>
            </>
          ) : (
            <>
              <h3 className="text-xl font-bold">{node.title}</h3>
              <ul className="mt-4 space-y-2">
                {node.steps.map((s, i) => {
                  const done = ticks[node.id]?.[i] ?? false;
                  return (
                    <li key={i}>
                      <button
                        onClick={() =>
                          setTicks((t) => {
                            const cur =
                              t[node.id] ?? node.steps.map(() => false);
                            return {
                              ...t,
                              [node.id]: cur.map((v, j) => (j === i ? !v : v)),
                            };
                          })
                        }
                        className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left text-sm ${
                          done
                            ? "border-emerald-200 bg-emerald-50"
                            : "border-slate-200"
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                        ) : (
                          <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-300" />
                        )}
                        <span className={done ? "line-through opacity-60" : ""}>
                          {s}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              {node.escalate && (
                <a
                  href="tel:1777"
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white"
                >
                  <PhoneCall className="h-4 w-4" /> Still stuck? Call 1777
                </a>
              )}
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function SignalAdvisor() {
  const [bars, setBars] = useState(2);
  const info = SIGNAL_ADVICE.find((s) => s.bars === bars)!;
  const color = {
    bad: "bg-rose-500",
    warn: "bg-amber-500",
    good: "bg-emerald-500",
  }[info.tone];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="flex items-center gap-2 text-sm font-semibold">
        <Signal className="h-4 w-4 text-cyan-600" /> Signal advisor
      </p>
      <p className="mt-1 text-xs text-slate-500">
        How many bars does the router signal indicator show?
      </p>

      <div className="mt-5 flex items-end gap-3">
        {[0, 1, 2, 3, 4].map((n) => (
          <button
            key={n}
            onClick={() => setBars(n)}
            aria-label={`${n} bars`}
            className="flex flex-col items-center gap-1"
          >
            <motion.span
              animate={{
                height: 12 + n * 10,
                backgroundColor: n <= bars && n > 0 ? "#06b6d4" : "#e2e8f0",
              }}
              className="w-7 rounded-md"
            />
            <span
              className={`text-xs font-semibold ${
                bars === n ? "text-cyan-700" : "text-slate-400"
              }`}
            >
              {n}
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={bars}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-5"
        >
          <span
            className={`inline-block rounded-full px-3 py-1 text-xs font-semibold text-white ${color}`}
          >
            {info.label}
          </span>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
            {info.advice.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function DataBalance() {
  const [number, setNumber] = useState("");
  const [method, setMethod] = useState(BALANCE_METHODS[0].id);
  const { copied, copy } = useCopy();
  const m = BALANCE_METHODS.find((x) => x.id === method)!;
  const clean = number.replace(/\D/g, "");
  const shortcut = `#678*7*${clean || "<number>"}*1*2#`;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="flex items-center gap-2 text-sm font-semibold">
        <Gauge className="h-4 w-4 text-cyan-600" /> Check your data balance
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        {BALANCE_METHODS.map((x) => (
          <button
            key={x.id}
            onClick={() => setMethod(x.id)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
              method === x.id
                ? "bg-slate-900 text-white"
                : "text-slate-600 ring-1 ring-slate-200"
            }`}
          >
            {x.label}
          </button>
        ))}
      </div>

      <ol className="mt-4 space-y-2">
        {m.steps.map((s, i) => (
          <li key={s} className="flex gap-3 text-sm text-slate-700">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-500 text-xs font-bold text-white">
              {i + 1}
            </span>
            <span className="pt-0.5">{s}</span>
          </li>
        ))}
      </ol>

      <div className="mt-5 rounded-xl bg-cyan-50 p-4">
        <label className="text-xs font-semibold text-cyan-900">
          One-step shortcut: enter your Home Broadband number
          <Input
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            inputMode="numeric"
            placeholder="e.g. 0114123456"
            className="mt-1 bg-white font-mono"
          />
        </label>
        <div className="mt-3 flex items-center justify-between rounded-lg bg-slate-900 px-3 py-2">
          <span className="font-mono text-sm font-bold break-all text-cyan-300">
            {shortcut}
          </span>
          <button
            onClick={() => copy(shortcut, "sc")}
            disabled={!clean}
            className="ml-2 rounded-md bg-white/10 p-1.5 text-white disabled:opacity-40"
            aria-label="Copy shortcut"
          >
            {copied === "sc" ? (
              <Check className="h-4 w-4" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </button>
        </div>
        <p className="mt-2 text-xs text-cyan-900/80">
          If the shortcut does not work, use the menu steps above.
        </p>
      </div>
    </div>
  );
}

export function RouterLogin() {
  const [done, setDone] = useState(0);
  const { copied, copy } = useCopy();

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">Router login guide</p>
        <button
          onClick={() => copy("http://192.168.8.1", "ip")}
          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 font-mono text-xs font-bold text-cyan-300"
        >
          {copied === "ip" ? (
            <Check className="h-3.5 w-3.5" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          192.168.8.1
        </button>
      </div>

      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
        <motion.div
          className="h-full bg-cyan-500"
          animate={{ width: `${(done / ROUTER_LOGIN_STEPS.length) * 100}%` }}
        />
      </div>

      <ol className="mt-4 space-y-2">
        {ROUTER_LOGIN_STEPS.map((s, i) => {
          const ok = i < done;
          return (
            <li key={s}>
              <button
                onClick={() => setDone(ok ? i : i + 1)}
                className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left text-sm ${
                  ok ? "border-emerald-200 bg-emerald-50" : "border-slate-200"
                }`}
              >
                {ok ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-300" />
                )}
                <span className={ok ? "opacity-60" : ""}>{s}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className="mt-3 text-xs text-slate-500">
        The admin password is on the router sticker. It is not the Wi-Fi key.
      </p>
    </div>
  );
}

export function SlowChecklist() {
  const [done, setDone] = useState<boolean[]>(() => SLOW_CHECKS.map(() => false));
  const count = done.filter(Boolean).length;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">Slow internet checklist</p>
        <span className="text-xs text-slate-500">
          {count}/{SLOW_CHECKS.length}
        </span>
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {SLOW_CHECKS.map((c, i) => (
          <button
            key={c.title}
            onClick={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))}
            className={`rounded-xl border p-3 text-left ${
              done[i]
                ? "border-emerald-200 bg-emerald-50"
                : "border-slate-200 hover:border-cyan-300"
            }`}
          >
            <p className="flex items-center gap-2 text-sm font-semibold">
              {done[i] ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              ) : (
                <Circle className="h-4 w-4 text-slate-300" />
              )}
              {c.title}
            </p>
            <p className="mt-1 text-xs text-slate-600">{c.detail}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

export function HbbFaq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y rounded-2xl border border-slate-200 bg-white shadow-sm">
      {HBB_FAQ.map((f, i) => {
        const on = open === i;
        return (
          <div key={f.q}>
            <button
              onClick={() => setOpen(on ? null : i)}
              aria-expanded={on}
              className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left text-sm font-semibold"
            >
              {f.q}
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                  on ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-4 text-sm text-slate-600">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function RouterLink() {
  return (
    <a
      href="http://192.168.8.1"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold ring-1 ring-white/20"
    >
      Open router page <ExternalLink className="h-3.5 w-3.5" />
    </a>
  );
}