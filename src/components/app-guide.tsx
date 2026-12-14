"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Smartphone,
  Tv,
  Wifi,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Clock,
  CheckCircle2,
  Info,
  Hand,
} from "lucide-react";
import {
  GUIDE_TASKS,
  SECTION_META,
  type GuideSection,
  type MockScreen,
} from "@/data/dialog-app";

const SECTION_ICON: Record<
  GuideSection,
  React.ComponentType<{ className?: string }>
> = { start: Smartphone, dtv: Tv, hbb: Wifi };

function Phone({ screen, color }: { screen: MockScreen; color: string }) {
  return (
    <div className="mx-auto w-56 rounded-[2rem] border-[6px] border-slate-900 bg-slate-900 shadow-2xl">
      <div className="mx-auto h-4 w-20 rounded-b-xl bg-slate-900" />
      <div className="h-80 overflow-hidden rounded-[1.4rem] bg-white">
        <div className={`px-4 py-3 text-sm font-bold text-white ${color}`}>
          <AnimatePresence mode="wait">
            <motion.span
              key={screen.title}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="block"
            >
              {screen.title}
            </motion.span>
          </AnimatePresence>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={screen.title + screen.items.join()}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="space-y-2.5 p-3"
          >
            {screen.items.map((it, i) => {
              const hit = i === screen.tap;
              return (
                <div key={it} className="relative">
                  <div
                    className={`rounded-xl border px-3 py-3 text-xs font-medium ${
                      hit
                        ? "border-transparent bg-slate-900 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-600"
                    }`}
                  >
                    {it}
                  </div>
                  {hit && (
                    <>
                      <motion.span
                        className="absolute top-1/2 right-3 h-8 w-8 -translate-y-1/2 rounded-full bg-amber-400/50"
                        animate={{ scale: [1, 1.7], opacity: [0.7, 0] }}
                        transition={{ repeat: Infinity, duration: 1.2 }}
                      />
                      <Hand className="absolute top-1/2 right-4 h-5 w-5 -translate-y-1/2 text-amber-300" />
                    </>
                  )}
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function AppGuide() {
  const [section, setSection] = useState<GuideSection>("start");
  const tasks = GUIDE_TASKS.filter((t) => t.section === section);
  const [taskId, setTaskId] = useState(tasks[0].id);
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(false);

  const task = tasks.find((t) => t.id === taskId) ?? tasks[0];
  const meta = SECTION_META[section];
  const last = task.steps.length - 1;

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => {
      setStep((s) => {
        if (s >= last) {
          setAuto(false);
          return s;
        }
        return s + 1;
      });
    }, 2600);
    return () => clearInterval(t);
  }, [auto, last]);

  const changeSection = (s: GuideSection) => {
    setSection(s);
    setTaskId(GUIDE_TASKS.find((t) => t.section === s)!.id);
    setStep(0);
    setAuto(false);
  };
  const changeTask = (id: string) => {
    setTaskId(id);
    setStep(0);
    setAuto(false);
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {(Object.keys(SECTION_META) as GuideSection[]).map((s) => {
          const Icon = SECTION_ICON[s];
          const on = section === s;
          return (
            <button
              key={s}
              onClick={() => changeSection(s)}
              className="relative flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium"
            >
              {on && (
                <motion.span
                  layoutId="guide-section"
                  className={`absolute inset-0 rounded-full ${SECTION_META[s].accent}`}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span
                className={`relative flex items-center gap-1.5 ${
                  on ? "text-white" : "text-slate-600"
                }`}
              >
                <Icon className="h-4 w-4" />
                {SECTION_META[s].label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {tasks.map((t) => (
          <button
            key={t.id}
            onClick={() => changeTask(t.id)}
            className={`rounded-xl border p-3 text-left transition-all ${
              task.id === t.id
                ? `bg-white shadow-md ring-2 ${meta.ring}`
                : "border-slate-200 bg-white/60 hover:bg-white"
            }`}
          >
            <p className="text-sm font-semibold">{t.label}</p>
            <p className="mt-0.5 text-xs text-slate-500">{t.summary}</p>
            <p className="mt-2 flex items-center gap-1 text-xs text-slate-400">
              <Clock className="h-3 w-3" /> ~{t.minutes} min
            </p>
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:grid-cols-[260px_1fr]">
        <div>
          <Phone screen={task.steps[step].screen} color={meta.accent} />
          <div className="mt-4 flex items-center justify-center gap-2">
            <button
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              aria-label="Previous step"
              className="rounded-full p-2 ring-1 ring-slate-200 disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => {
                if (step >= last) setStep(0);
                setAuto((a) => !a);
              }}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white ${meta.accent}`}
            >
              {auto ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
              {auto ? "Pause" : "Auto-play"}
            </button>
            <button
              onClick={() => setStep((s) => Math.min(last, s + 1))}
              disabled={step === last}
              aria-label="Next step"
              className="rounded-full p-2 ring-1 ring-slate-200 disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold">{task.label}</h3>

          {task.before && (
            <div className={`mt-3 rounded-xl p-3 text-sm ${meta.soft}`}>
              <p className="font-semibold">Before you start</p>
              <ul className="mt-1 list-disc space-y-0.5 pl-5">
                {task.before.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          )}

          <ol className="mt-4 space-y-2">
            {task.steps.map((s, i) => {
              const state =
                i < step ? "done" : i === step ? "current" : "todo";
              return (
                <li key={s.text}>
                  <button
                    onClick={() => {
                      setStep(i);
                      setAuto(false);
                    }}
                    className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left text-sm transition-colors ${
                      state === "current"
                        ? "border-slate-900 bg-slate-50"
                        : state === "done"
                          ? "border-emerald-200 bg-emerald-50"
                          : "border-slate-200 opacity-70"
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${
                        state === "done"
                          ? "bg-emerald-500"
                          : state === "current"
                            ? meta.accent
                            : "bg-slate-300"
                      }`}
                    >
                      {state === "done" ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        i + 1
                      )}
                    </span>
                    <span className="pt-0.5">{s.text}</span>
                  </button>
                </li>
              );
            })}
          </ol>

          {task.note && (
            <p className="mt-4 flex gap-2 rounded-lg border border-cyan-200 bg-cyan-50 p-3 text-xs text-cyan-900">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              {task.note}
            </p>
          )}

          {task.fallback && (
            <div className="mt-5">
              <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                No app? Use this instead
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {task.fallback.map((f) => (
                  <div
                    key={f.label}
                    className="rounded-xl border border-dashed border-slate-300 p-3"
                  >
                    <p className="text-xs font-bold">{f.label}</p>
                    <p className="mt-0.5 text-xs text-slate-600">{f.how}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}