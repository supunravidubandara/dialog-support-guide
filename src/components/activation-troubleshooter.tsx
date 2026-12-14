"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wand2,
  MessageSquareCode,
  RefreshCw,
  ArrowLeft,
  RotateCcw,
  CheckCircle2,
  Circle,
  AlertTriangle,
  XCircle,
  Copy,
  Check,
  PhoneCall,
  ChevronRight,
} from "lucide-react";
import { WIZARD_NODES } from "@/data/activation-troubleshooter";
import { validateSms, type Network } from "@/lib/sms-validator";
import { Input } from "@/components/ui/input";

type Tab = "wizard" | "sms" | "rescan";

const TABS: {
  id: Tab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "wizard", label: "Diagnose", icon: Wand2 },
  { id: "sms", label: "SMS checker", icon: MessageSquareCode },
  { id: "rescan", label: "Rescan guide", icon: RefreshCw },
];

function Wizard({ goTo }: { goTo: (t: Tab) => void }) {
  const [path, setPath] = useState<string[]>(["start"]);
  const [ticks, setTicks] = useState<Record<string, boolean[]>>({});
  const node = WIZARD_NODES[path[path.length - 1]];
  const questionsAnswered = path.length - 1;

  const reset = () => setPath(["start"]);
  const back = () => setPath((p) => (p.length > 1 ? p.slice(0, -1) : p));

  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          {Array.from({ length: Math.max(4, questionsAnswered + 1) }).map(
            (_, i) => (
              <motion.span
                key={i}
                animate={{
                  backgroundColor:
                    i <= questionsAnswered ? "#f59e0b" : "#e2e8f0",
                  width: i === questionsAnswered ? 28 : 12,
                }}
                className="h-1.5 rounded-full"
              />
            )
          )}
        </div>
        <div className="flex gap-2">
          <button
            onClick={back}
            disabled={path.length === 1}
            className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-600 ring-1 ring-slate-200 disabled:opacity-30"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back
          </button>
          <button
            onClick={reset}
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
              {node.hint && (
                <p className="mt-1 text-sm text-slate-500">{node.hint}</p>
              )}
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
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-left text-sm font-medium shadow-sm hover:border-amber-300 hover:bg-amber-50"
                  >
                    {o.label}
                    <ChevronRight className="h-4 w-4 text-slate-400" />
                  </motion.button>
                ))}
              </div>
            </>
          ) : (
            <>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                <CheckCircle2 className="h-3.5 w-3.5" /> Diagnosis
              </span>
              <h3 className="mt-3 text-xl font-bold">{node.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{node.summary}</p>

              <ul className="mt-5 space-y-2">
                {node.steps.map((s, i) => {
                  const done = ticks[node.id]?.[i] ?? false;
                  return (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.06 }}
                    >
                      <button
                        onClick={() =>
                          setTicks((t) => {
                            const cur =
                              t[node.id] ?? node.steps.map(() => false);
                            return {
                              ...t,
                              [node.id]: cur.map((v, j) =>
                                j === i ? !v : v
                              ),
                            };
                          })
                        }
                        className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left text-sm ${
                          done
                            ? "border-emerald-200 bg-emerald-50"
                            : "border-slate-200 bg-white"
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
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {node.openTool && (
                  <button
                    onClick={() => goTo(node.openTool!)}
                    className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
                  >
                    {node.openTool === "sms"
                      ? "Open SMS checker"
                      : "Open rescan guide"}
                  </button>
                )}
                {node.escalate && (
                  <a
                    href="tel:1777"
                    className="inline-flex items-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white"
                  >
                    <PhoneCall className="h-4 w-4" /> Call 1777
                  </a>
                )}
              </div>
              {node.escalate && (
                <p className="mt-3 text-xs text-slate-500">{node.escalate}</p>
              )}
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function SmsChecker() {
  const [network, setNetwork] = useState<Network>("dialog");
  const [sms, setSms] = useState("");
  const [dest, setDest] = useState("");
  const [copied, setCopied] = useState(false);
  const result = validateSms(sms, network, dest);

  const icon = {
    error: <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />,
    warn: <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />,
    ok: <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />,
  };
  const tone = {
    error: "border-rose-200 bg-rose-50 text-rose-900",
    warn: "border-amber-200 bg-amber-50 text-amber-900",
    ok: "border-emerald-200 bg-emerald-50 text-emerald-900",
  };

  const copy = async () => {
    if (!result.suggestion) return;
    await navigator.clipboard.writeText(result.suggestion);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["dialog", "Texting from Dialog"],
            ["other", "Texting from another network"],
          ] as const
        ).map(([v, l]) => (
          <button
            key={v}
            onClick={() => setNetwork(v)}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium ${
              network === v
                ? "bg-slate-900 text-white"
                : "bg-white text-slate-600 ring-1 ring-slate-200"
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <label className="text-xs font-semibold text-slate-600 sm:col-span-2">
          Your SMS text
          <Input
            value={sms}
            onChange={(e) => setSms(e.target.value)}
            placeholder="e.g. ON 1234567890 114"
            className="mt-1 bg-white font-mono"
          />
        </label>
        <label className="text-xs font-semibold text-slate-600">
          Sent to (optional)
          <Input
            value={dest}
            onChange={(e) => setDest(e.target.value)}
            placeholder="679"
            className="mt-1 bg-white font-mono"
          />
        </label>
      </div>

      <div className="mt-4 space-y-2">
        <AnimatePresence initial={false}>
          {result.issues.map((i) => (
            <motion.div
              key={i.level + i.text}
              layout
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`flex gap-2 rounded-xl border p-3 text-sm ${tone[i.level]}`}
            >
              {icon[i.level]}
              {i.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {result.suggestion && (
        <div className="mt-4 rounded-xl bg-slate-900 p-4">
          <p className="text-xs text-slate-400">
            Corrected message, send to {result.destination}
          </p>
          <p className="mt-1 font-mono text-lg font-bold break-all text-amber-300">
            {result.suggestion}
          </p>
          <button
            onClick={copy}
            className="mt-3 inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/20"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {copied ? "Copied" : "Copy corrected text"}
          </button>
        </div>
      )}

      <div className="mt-5 grid gap-2 text-xs text-slate-600 sm:grid-cols-3">
        {[
          "ON 1234567890 114",
          "OFF 1234567890 114",
          "RESCAN 1234567890",
        ].map((ex) => (
          <button
            key={ex}
            onClick={() => setSms(ex)}
            className="rounded-lg border border-dashed border-slate-300 p-2 text-left font-mono hover:bg-slate-50"
          >
            {ex}
          </button>
        ))}
      </div>
    </div>
  );
}

const RESCAN_METHODS = [
  {
    id: "app",
    label: "MyDialog app",
    steps: [
      "Switch the decoder on.",
      "Open MyDialog and select Dialog TV.",
      "Tap Rescan.",
    ],
  },
  {
    id: "sms",
    label: "SMS",
    steps: [
      "Switch the decoder on.",
      "Type RESCAN, a space, then your Dialog TV account number.",
      "Send it to 679 (Dialog) or 0770 679 679 (other networks).",
    ],
  },
  {
    id: "ussd",
    label: "USSD",
    steps: [
      "Switch the decoder on.",
      "Dial #679# and choose Self Help.",
      "Enter your Dialog TV account number.",
      "Choose option 1 to rescan, then press 1 again and send.",
    ],
  },
] as const;

function RescanGuide() {
  const [m, setM] = useState<(typeof RESCAN_METHODS)[number]["id"]>("app");
  const [step, setStep] = useState(0);
  const method = RESCAN_METHODS.find((x) => x.id === m)!;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {RESCAN_METHODS.map((x) => (
          <button
            key={x.id}
            onClick={() => {
              setM(x.id);
              setStep(0);
            }}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium ${
              m === x.id
                ? "bg-slate-900 text-white"
                : "bg-white text-slate-600 ring-1 ring-slate-200"
            }`}
          >
            {x.label}
          </button>
        ))}
      </div>

      <ol className="mt-5 space-y-3">
        {method.steps.map((s, i) => {
          const state =
            i < step ? "done" : i === step ? "current" : "todo";
          return (
            <motion.li
              key={m + i}
              layout
              className={`flex items-start gap-3 rounded-xl border p-3 text-sm ${
                state === "current"
                  ? "border-amber-300 bg-amber-50"
                  : state === "done"
                    ? "border-emerald-200 bg-emerald-50"
                    : "border-slate-200 bg-white opacity-60"
              }`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${
                  state === "done"
                    ? "bg-emerald-500"
                    : state === "current"
                      ? "bg-amber-500"
                      : "bg-slate-300"
                }`}
              >
                {state === "done" ? <Check className="h-3.5 w-3.5" /> : i + 1}
              </span>
              <span className="pt-0.5">{s}</span>
            </motion.li>
          );
        })}
      </ol>

      <div className="mt-4 flex gap-2">
        <button
          onClick={() =>
            setStep((s) => Math.min(s + 1, method.steps.length))
          }
          disabled={step >= method.steps.length}
          className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
        >
          {step >= method.steps.length ? "All done" : "Done, next step"}
        </button>
        <button
          onClick={() => setStep(0)}
          className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-600 ring-1 ring-slate-200"
        >
          Start over
        </button>
      </div>

      {step >= method.steps.length && (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900"
        >
          Rescan sent. Keep the decoder on for a few minutes while the channel
          list refreshes.
        </motion.p>
      )}
    </div>
  );
}

export function ActivationTroubleshooter() {
  const [tab, setTab] = useState<Tab>("wizard");

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap gap-2 border-b pb-4">
        {TABS.map((t) => {
          const Icon = t.icon;
          const on = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="relative flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium"
            >
              {on && (
                <motion.span
                  layoutId="troubleshooter-tab"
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
                {t.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="pt-5">
        {tab === "wizard" && <Wizard goTo={setTab} />}
        {tab === "sms" && <SmsChecker />}
        {tab === "rescan" && <RescanGuide />}
      </div>
    </div>
  );
}