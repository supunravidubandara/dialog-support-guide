import Link from "next/link";
import { ArrowRight, Tv } from "lucide-react";
import { TROUBLESHOOTING_ISSUES } from "@/data/troubleshooting";
import { IssueCard } from "@/components/issue-card";
import { ErrorExplorer } from "@/components/error-explorer";
import { ChannelActivation } from "@/components/channel-activation";
import { ActivationTroubleshooter } from "@/components/activation-troubleshooter";
import { DTV_ERROR_CODES } from "@/data/error-codes";

export default function DtvPage() {
  const issues = TROUBLESHOOTING_ISSUES.filter((i) => i.category === "tv");

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="relative -mt-[68px] overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-amber-900 pt-[68px] text-white">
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
            <Tv className="h-3.5 w-3.5 text-amber-300" />
            Dialog TV
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Dialog TV help center
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
            Activate channels, fix activation and rescan problems, and decode
            error messages.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs">
            <a
              href="#channels"
              className="rounded-full bg-amber-500 px-3.5 py-1.5 font-semibold text-white"
            >
              Activate extra channels
            </a>
            <a
              href="#fixer"
              className="rounded-full bg-white/10 px-3.5 py-1.5 font-semibold ring-1 ring-white/20"
            >
              Activation troubleshooter
            </a>
            <a
              href="#errors"
              className="rounded-full bg-white/10 px-3.5 py-1.5 font-semibold ring-1 ring-white/20"
            >
              Error codes ({DTV_ERROR_CODES.length} guides)
            </a>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-5xl px-4 py-10">
        <div id="channels" className="scroll-mt-24">
          <h2 className="text-2xl font-bold tracking-tight">
            How to activate extra channels
          </h2>
          <p className="mt-1 mb-5 max-w-2xl text-sm text-slate-600">
            Pick a method below. The SMS builder writes the exact message for
            you.
          </p>
          <ChannelActivation />
        </div>

        <div id="fixer" className="mt-16 scroll-mt-24">
          <h2 className="text-2xl font-bold tracking-tight">
            Activation troubleshooter
          </h2>
          <p className="mt-1 mb-5 max-w-2xl text-sm text-slate-600">
            Rescan not working, pack channels missing, or an SMS that gets no
            reply? Answer a few questions or check your text.
          </p>
          <ActivationTroubleshooter />
        </div>

        <div id="errors" className="mt-16 scroll-mt-24">
          <h2 className="text-2xl font-bold tracking-tight">
            Error code center
          </h2>
          <p className="mt-1 mb-5 max-w-2xl text-sm text-slate-600">
            Pick what you see on screen, or search a code.
          </p>
          <ErrorExplorer />
        </div>

        <h2 className="mt-16 text-2xl font-bold tracking-tight">
          Quick troubleshooting guides
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {issues.map((issue) => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </div>

        <Link
          href="/hbb"
          className="mt-10 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
        >
          Looking for Home Broadband? <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </main>
  );
}