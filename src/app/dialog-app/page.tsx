import Link from "next/link";
import {
  Smartphone,
  Download,
  Apple,
  Tv,
  Wifi,
  CreditCard,
  Gauge,
  RefreshCw,
  Link2,
  Package,
  Wallet,
} from "lucide-react";
import { APP_FEATURES, APP_LINKS } from "@/data/dialog-app";
import { AppGuide } from "@/components/app-guide";

const FEATURE_ICONS = [Link2, CreditCard, RefreshCw, Gauge, Package, Wallet];

export default function DialogAppPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="relative -mt-[68px] overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-800 pt-[68px] text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
        <div className="relative mx-auto max-w-5xl px-4 py-14 text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg">
            <Smartphone className="h-7 w-7" />
          </span>
          <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
            Use the MyDialog app for TV and Broadband
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-200 sm:text-base">
            Step-by-step walkthroughs for rescans, channel activation, bill
            payments, data checks and add-ons.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={APP_LINKS.android}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-slate-900"
            >
              <Download className="h-4 w-4" /> Google Play
            </a>
            <a
              href={APP_LINKS.ios}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2.5 text-sm font-semibold ring-1 ring-white/30"
            >
              <Apple className="h-4 w-4" /> App Store
            </a>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-5xl px-4 py-10">
        <h2 className="text-2xl font-bold tracking-tight">What the app does</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {APP_FEATURES.map((f, i) => {
            const Icon = FEATURE_ICONS[i % FEATURE_ICONS.length];
            return (
              <div
                key={f.title}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white">
                  <Icon className="h-4 w-4" />
                </span>
                <p className="mt-3 text-sm font-semibold">{f.title}</p>
                <p className="mt-1 text-xs text-slate-600">{f.detail}</p>
              </div>
            );
          })}
        </div>

        <h2 className="mt-14 text-2xl font-bold tracking-tight">
          Interactive walkthroughs
        </h2>
        <p className="mt-1 mb-5 max-w-2xl text-sm text-slate-600">
          Pick a service and a task. The phone shows where to tap at each step.
          The screens are a simplified illustration, so real labels may differ
          slightly.
        </p>
        <AppGuide />

        <div className="mt-12 grid gap-3 sm:grid-cols-2">
          <Link
            href="/dtv"
            className="flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-semibold text-amber-900"
          >
            <Tv className="h-5 w-5" /> Dialog TV help center
          </Link>
          <Link
            href="/hbb"
            className="flex items-center gap-3 rounded-2xl border border-cyan-200 bg-cyan-50 p-4 text-sm font-semibold text-cyan-900"
          >
            <Wifi className="h-5 w-5" /> Home Broadband help center
          </Link>
        </div>
      </section>
    </main>
  );
}