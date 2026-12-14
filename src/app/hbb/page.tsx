import Link from "next/link";
import { ArrowRight, Wifi } from "lucide-react";
import { TROUBLESHOOTING_ISSUES } from "@/data/troubleshooting";
import { IssueCard } from "@/components/issue-card";
import {
  QuickCodes,
  Diagnosis,
  SignalAdvisor,
  DataBalance,
  RouterLogin,
  SlowChecklist,
  HbbFaq,
  RouterLink,
} from "@/components/hbb-tools";

function SectionTitle({
  id,
  title,
  sub,
}: {
  id: string;
  title: string;
  sub: string;
}) {
  return (
    <div id={id} className="mt-16 mb-5 scroll-mt-24">
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      <p className="mt-1 max-w-2xl text-sm text-slate-600">{sub}</p>
    </div>
  );
}

export default function HbbPage() {
  const issues = TROUBLESHOOTING_ISSUES.filter((i) => i.category === "hbb");

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="relative -mt-[68px] overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-900 pt-[68px] text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
        <div className="relative mx-auto max-w-5xl px-4 py-12">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium ring-1 ring-white/15">
            <Wifi className="h-3.5 w-3.5 text-cyan-300" />
            Home Broadband
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Home Broadband help center
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
            Fix no-internet and slow-speed problems, check your data, and get
            into your router settings.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs">
            <a
              href="#diagnose"
              className="rounded-full bg-cyan-500 px-3.5 py-1.5 font-semibold text-white"
            >
              Diagnose my problem
            </a>
            <a
              href="#data"
              className="rounded-full bg-white/10 px-3.5 py-1.5 font-semibold ring-1 ring-white/20"
            >
              Check data
            </a>
            <a
              href="#router"
              className="rounded-full bg-white/10 px-3.5 py-1.5 font-semibold ring-1 ring-white/20"
            >
              Router login
            </a>
            <RouterLink />
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-5xl px-4 pt-10 pb-10">
        <h2 className="text-2xl font-bold tracking-tight">Quick codes</h2>
        <p className="mt-1 mb-5 text-sm text-slate-600">
          Dial these from a Dialog mobile.
        </p>
        <QuickCodes />

        <SectionTitle
          id="diagnose"
          title="Diagnose your problem"
          sub="Answer a few questions and get the right fix."
        />
        <Diagnosis />

        <SectionTitle
          id="signal"
          title="Signal and speed"
          sub="Router placement is the most common cause of weak or slow service."
        />
        <div className="grid gap-4 lg:grid-cols-2">
          <SignalAdvisor />
          <SlowChecklist />
        </div>

        <SectionTitle
          id="data"
          title="Data and top-ups"
          sub="Check what you have left, extend it, or recharge with a data card."
        />
        <DataBalance />

        <SectionTitle
          id="router"
          title="Router settings and Wi-Fi"
          sub="Change your Wi-Fi name and password, or recover access."
        />
        <RouterLogin />

        <SectionTitle
          id="faq"
          title="Frequently asked questions"
          sub="Short answers to common Home Broadband questions."
        />
        <HbbFaq />

        <h2 className="mt-16 text-2xl font-bold tracking-tight">
          Detailed troubleshooting guides
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {issues.map((issue) => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </div>

        <Link
          href="/dtv"
          className="mt-10 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
        >
          Looking for Dialog TV? <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </main>
  );
}