"use client";

import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
  Search,
  Tv,
  Wifi,
  PhoneCall,
  AlertCircle,
  Radio,
  Globe,
} from "lucide-react";
import {
  TROUBLESHOOTING_ISSUES,
  type ServiceCategory,
} from "@/data/troubleshooting";
import { IssueCard } from "@/components/issue-card";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

function SupportTile({
  icon: Icon,
  title,
  lines,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  lines: React.ReactNode[];
}) {
  return (
    <div className="group rounded-lg border p-4 transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm">
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-md bg-slate-100 text-slate-600 group-hover:bg-slate-900 group-hover:text-white">
          <Icon className="h-4 w-4" />
        </span>
        <p className="font-semibold">{title}</p>
      </div>
      <div className="mt-2 space-y-1 text-xs text-slate-600">
        {lines.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | ServiceCategory>("all");

  const filteredIssues = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TROUBLESHOOTING_ISSUES.filter((item) => {
      const matchesTab = activeTab === "all" || item.category === activeTab;
      if (!matchesTab) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.codeOrTag.toLowerCase().includes(q) ||
        item.steps.some((step) => step.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, activeTab]);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="relative -mt-[68px] overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 pt-[68px] text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
        <div className="relative mx-auto max-w-5xl px-4 py-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/90 ring-1 ring-white/15">
              <Radio className="h-3.5 w-3.5 text-emerald-400" />
              Unofficial Community Guide
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/70 ring-1 ring-white/15">
              Dialog TV &amp; Home Broadband
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Signal down? Find the fix in{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-amber-300 bg-clip-text text-transparent">
              seconds.
            </span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
            Quick, step-by-step fixes for signal issues, error codes, router
            connectivity, and Wi-Fi setup.
          </p>

          <div className="mt-6 rounded-xl border border-white/10 bg-slate-900/70 p-3 backdrop-blur">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search a code (E-48), Wi-Fi, 192.168.8.1, or #678#..."
                  className="border-white/15 bg-white/10 pl-9 text-white placeholder:text-slate-400"
                />
              </div>

              <Tabs
                value={activeTab}
                onValueChange={(value) =>
                  setActiveTab(value as "all" | ServiceCategory)
                }
              >
                <TabsList className="bg-white/10">
                  <TabsTrigger value="all">
                    All ({TROUBLESHOOTING_ISSUES.length})
                  </TabsTrigger>
                  <TabsTrigger value="tv" className="gap-1.5">
                    <Tv className="h-3.5 w-3.5" />
                    Dialog TV
                  </TabsTrigger>
                  <TabsTrigger value="hbb" className="gap-1.5">
                    <Wifi className="h-3.5 w-3.5" />
                    Broadband
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-5xl px-4 py-8">
        {filteredIssues.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
              <AlertCircle className="mb-2 h-8 w-8 text-slate-400" />
              <p className="font-medium">
                No matching troubleshooting guides found
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try another keyword like &ldquo;signal&rdquo;,
                &ldquo;Wi-Fi&rdquo;, &ldquo;E-48&rdquo;, or switch tabs.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredIssues.map((issue) => (
                <IssueCard key={issue.id} issue={issue} />
              ))}
            </AnimatePresence>
          </div>
        )}

        <Card className="mt-8 overflow-hidden border-slate-200 bg-white">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <PhoneCall className="h-4 w-4 text-slate-500" />
              Still stuck? Reach official support
            </CardTitle>
            <CardDescription>
              Use official channels for account-specific billing, line faults,
              or technician dispatches.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-3">
            <SupportTile
              icon={Radio}
              title="USSD Self-Help"
              lines={[
                <span key="1">
                  <strong>#679#</strong> Dialog TV rescan / self-help
                </span>,
                <span key="2">
                  <strong>#678#</strong> Broadband &amp; data options
                </span>,
              ]}
            />
            <SupportTile
              icon={PhoneCall}
              title="Hotlines"
              lines={[
                <span key="1">
                  <strong>1777</strong> Mobile, Broadband &amp; DTV
                </span>,
                <span key="2">
                  <strong>011 710 0100</strong> Fixed Line &amp; Broadband
                </span>,
              ]}
            />
            <SupportTile
              icon={Globe}
              title="MyDialog & Web"
              lines={[
                <span key="1">Check usage, payments &amp; service status</span>,
                <span key="2">via the MyDialog app or dialog.lk</span>,
              ]}
            />
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-xs text-slate-400">
          Community reference only. Not affiliated with Dialog Axiata PLC.
        </p>
      </section>
    </main>
  );
}