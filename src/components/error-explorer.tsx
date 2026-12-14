"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  Clock,
  CheckCircle2,
  Circle,
  PhoneCall,
  Lightbulb,
  Timer,
  Sparkles,
  AlertTriangle,
} from "lucide-react";
import {
  DTV_ERROR_CODES,
  SEVERITY_META,
  type DtvErrorCode,
  type Severity,
} from "@/data/error-codes";
import { Input } from "@/components/ui/input";

const SYMPTOMS: { label: string; id: string }[] = [
  { label: "No picture / frozen", id: "no-reception" },
  { label: "Smart card message", id: "smart-card" },
  { label: "Waiting for authorization", id: "authorization" },
  { label: "No channels", id: "no-services" },
  { label: "No sound", id: "audio-decoding" },
  { label: "Blank / logo only", id: "blank-logo" },
  { label: "Won't power on", id: "power-unit" },
];

const FILTERS: { value: "all" | Severity; label: string }[] = [
  { value: "all", label: "All" },
  { value: "self-fix", label: "Fix it myself" },
  { value: "wait", label: "Just wait" },
  { value: "call-support", label: "Needs support" },
];

function WaitTimer({ minutes }: { minutes: number }) {
  const total = minutes * 60;
  const [left, setLeft] = useState(total);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || left <= 0) return;
    const t = setInterval(() => setLeft((v) => v - 1), 1000);
    return () => clearInterval(t);
  }, [running, left]);

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const pct = ((total - left) / total) * 100;

  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-semibold text-amber-800">
          <Timer className="h-4 w-4" /> Wait timer
        </span>
        <span className="font-mono text-2xl font-bold text-amber-900">
          {mm}:{ss}
        </span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-amber-100">
        <motion.div
          className="h-full bg-amber-500"
          animate={{ width: `${pct}%` }}
          transition={{ ease: "linear", duration: 0.4 }}
        />
      </div>
      <div className="mt-3 flex gap-2">
        <button
          onClick={() => setRunning((v) => !v)}
          className="rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white"
        >
          {running ? "Pause" : left === total ? "Start timer" : "Resume"}
        </button>
        <button
          onClick={() => {
            setRunning(false);
            setLeft(total);
          }}
          className="rounded-lg border border-amber-300 px-3 py-1.5 text-xs font-semibold text-amber-800"
        >
          Reset
        </button>
      </div>
      {left <= 0 && (
        <p className="mt-3 text-sm font-medium text-amber-900">
          Time is up. If the message is still there, call 1777.
        </p>
      )}
    </div>
  );
}

function DetailPanel({
  item,
  onClose,
}: {
  item: DtvErrorCode;
  onClose: () => void;
}) {
  const [done, setDone] = useState<boolean[]>(() =>
    item.steps.map(() => false)
  );
  const meta = SEVERITY_META[item.severity];
  const count = done.filter(Boolean).length;
  const pct = (count / item.steps.length) * 100;
  const allDone = count === item.steps.length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <>
      <motion.div
        className="fixed inset-0 z-[60] bg-slate-900/50 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.aside
        className="fixed top-0 right-0 z-[70] flex h-full w-full max-w-md flex-col overflow-y-auto bg-white shadow-2xl"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 320, damping: 34 }}
        role="dialog"
        aria-modal="true"
      >
        <div className="sticky top-0 z-10 border-b bg-white/95 p-5 backdrop-blur">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap gap-1.5">
                {item.codes.map((c) => (
                  <span
                    key={c}
                    className="rounded-md bg-slate-900 px-2 py-1 font-mono text-xs font-bold text-amber-300"
                  >
                    {c}
                  </span>
                ))}
              </div>
              <h2 className="mt-2 text-xl font-bold leading-snug">
                {item.name}
              </h2>
            </div>
            <button
              onClick={onClose}
              aria-label="Close"
              className="rounded-lg bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
            <motion.div
              className={`h-full ${allDone ? "bg-emerald-500" : "bg-amber-500"}`}
              animate={{ width: `${pct}%` }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
            />
          </div>
          <p className="mt-1.5 text-xs text-slate-500">
            {count} of {item.steps.length} steps done
          </p>
        </div>

        <div className="space-y-5 p-5">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className={`rounded-xl border p-3 ${meta.chip}`}>
              <p className="text-xs opacity-70">Difficulty</p>
              <p className="font-semibold">{meta.label}</p>
            </div>
            <div className="rounded-xl border bg-slate-50 p-3">
              <p className="text-xs text-slate-500">Estimated time</p>
              <p className="flex items-center gap-1.5 font-semibold">
                <Clock className="h-3.5 w-3.5" /> ~{item.estimatedMinutes} min
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
              What you see
            </p>
            <p className="mt-1 text-sm text-slate-700">{item.symptom}</p>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
              Likely cause
            </p>
            <p className="mt-1 text-sm text-slate-700">{item.cause}</p>
          </div>

          {item.severity === "wait" && (
            <WaitTimer minutes={item.estimatedMinutes} />
          )}

          <div>
            <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
              Fix checklist
            </p>
            <ul className="mt-2 space-y-2">
              {item.steps.map((s, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <button
                    onClick={() =>
                      setDone((d) => d.map((v, j) => (j === i ? !v : v)))
                    }
                    className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left text-sm transition-colors ${
                      done[i]
                        ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    {done[i] ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    ) : (
                      <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-300" />
                    )}
                    <span className={done[i] ? "line-through opacity-70" : ""}>
                      {s}
                    </span>
                  </button>
                </motion.li>
              ))}
            </ul>
          </div>

          {item.tip && (
            <div className="flex gap-2 rounded-xl border border-cyan-200 bg-cyan-50 p-3 text-sm text-cyan-900">
              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" />
              <p>{item.tip}</p>
            </div>
          )}

          <AnimatePresence>
            {(allDone || item.severity === "call-support") && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-xl border border-rose-200 bg-rose-50 p-4"
              >
                <p className="flex items-center gap-2 text-sm font-semibold text-rose-800">
                  <AlertTriangle className="h-4 w-4" />
                  {allDone ? "Still not fixed?" : "Contact support"}
                </p>
                <p className="mt-1 text-sm text-rose-900">{item.escalate}</p>
                <a
                  href="tel:1777"
                  className="mt-3 inline-flex items-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white"
                >
                  <PhoneCall className="h-4 w-4" /> Call 1777
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.aside>
    </>
  );
}

export function ErrorExplorer() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | Severity>("all");
  const [selected, setSelected] = useState<DtvErrorCode | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DTV_ERROR_CODES.filter((e) => {
      if (filter !== "all" && e.severity !== filter) return false;
      if (!q) return true;
      return (
        e.name.toLowerCase().includes(q) ||
        e.symptom.toLowerCase().includes(q) ||
        e.cause.toLowerCase().includes(q) ||
        e.codes.some((c) => c.toLowerCase().includes(q)) ||
        e.steps.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [query, filter]);

  const pickSymptom = (id: string) => {
    const found = DTV_ERROR_CODES.find((e) => e.id === id);
    if (found) setSelected(found);
  };

  return (
    <div>
      <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-5">
        <p className="flex items-center gap-2 text-sm font-semibold text-amber-800">
          <Sparkles className="h-4 w-4" /> What do you see on your TV?
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {SYMPTOMS.map((s, i) => (
            <motion.button
              key={s.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => pickSymptom(s.id)}
              className="rounded-full border border-amber-300 bg-white px-3.5 py-1.5 text-sm font-medium text-amber-900 shadow-sm hover:bg-amber-100"
            >
              {s.label}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a code like E-48, or a word like card, signal..."
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                filter === f.value
                  ? "bg-slate-900 text-white"
                  : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="mt-5 grid gap-4 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {results.map((e) => {
            const meta = SEVERITY_META[e.severity];
            return (
              <motion.button
                layout
                key={e.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelected(e)}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-400 to-orange-500" />
                <div className="flex flex-wrap items-center gap-1.5">
                  {e.codes.map((c) => (
                    <span
                      key={c}
                      className="rounded-md bg-slate-900 px-2 py-1 font-mono text-xs font-bold text-amber-300"
                    >
                      {c}
                    </span>
                  ))}
                </div>
                <h3 className="mt-3 text-lg font-bold leading-snug">
                  {e.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm text-slate-600">
                  {e.symptom}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${meta.chip}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                    {meta.label}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    <Clock className="h-3 w-3" /> ~{e.estimatedMinutes} min
                  </span>
                </div>
                <p className="mt-3 text-xs font-semibold text-amber-600 opacity-0 transition-opacity group-hover:opacity-100">
                  Open step-by-step fix
                </p>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {results.length === 0 && (
        <p className="mt-10 text-center text-sm text-slate-500">
          No matching error codes. Try a different word or clear the filter.
        </p>
      )}

      <AnimatePresence>
        {selected && (
          <DetailPanel
            key={selected.id}
            item={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}