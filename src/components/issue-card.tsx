"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tv, Wifi, ChevronDown } from "lucide-react";
import type { TroubleshootingIssue } from "@/data/troubleshooting";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const CATEGORY_THEME = {
  tv: {
    label: "Dialog TV",
    dot: "bg-amber-500",
    bar: "from-amber-400 to-orange-500",
    chip: "bg-amber-50 text-amber-700 border-amber-200",
    icon: Tv,
  },
  hbb: {
    label: "Home Broadband",
    dot: "bg-cyan-500",
    bar: "from-cyan-400 to-blue-500",
    chip: "bg-cyan-50 text-cyan-700 border-cyan-200",
    icon: Wifi,
  },
} as const;

export function IssueCard({ issue }: { issue: TroubleshootingIssue }) {
  const [open, setOpen] = useState(true);
  const theme = CATEGORY_THEME[issue.category];
  const Icon = theme.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
    >
      <Card className="group relative flex h-full flex-col overflow-hidden border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
        <div className={`h-1 w-full bg-gradient-to-r ${theme.bar}`} />
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <Badge variant="outline" className={`gap-1.5 border ${theme.chip}`}>
              <Icon className="h-3.5 w-3.5" />
              {theme.label}
            </Badge>
            <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-xs font-semibold text-slate-600">
              {issue.codeOrTag}
            </span>
          </div>
          <CardTitle className="mt-2 text-lg leading-snug">
            {issue.title}
          </CardTitle>
          <CardDescription>{issue.summary}</CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex w-full items-center justify-between rounded-md py-2 text-sm font-semibold text-slate-800"
            aria-expanded={open}
          >
            <span>Step-by-Step Fix ({issue.steps.length} steps)</span>
            <ChevronDown
              className={`h-4 w-4 text-slate-500 transition-transform ${
                open ? "rotate-180" : ""
              }`}
            />
          </button>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                key="content"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="overflow-hidden"
              >
                <ol className="mt-2 space-y-3">
                  {issue.steps.map((step, idx) => (
                    <li key={idx} className="relative flex gap-3">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${theme.dot}`}
                      >
                        {idx + 1}
                      </span>
                      <span className="pt-0.5 text-sm text-slate-700">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
                {issue.quickTip && (
                  <p className={`mt-4 rounded-md border p-2.5 text-xs ${theme.chip}`}>
                    <strong>Tip:</strong> {issue.quickTip}
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.div>
  );
}