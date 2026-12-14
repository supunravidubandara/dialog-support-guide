"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Tv,
  Wifi,
  Smartphone,
  Info,
  Mail,
  Menu,
  X,
  Radio,
  ArrowRight,
} from "lucide-react";

const NAV = [
  { href: "/dtv", label: "DTV", icon: Tv },
  { href: "/hbb", label: "HBB", icon: Wifi },
  { href: "/dialog-app", label: "Dialog App", icon: Smartphone },
  { href: "/about", label: "About Us", icon: Info },
  { href: "/contact", label: "Contact Us", icon: Mail },
];

export function SiteNavbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close mobile menu on route change
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3">
      <nav
        className={`mx-auto flex max-w-5xl items-center justify-between rounded-2xl border px-3 py-2 transition-all duration-300 ${
          scrolled
            ? "border-slate-200 bg-white/90 shadow-lg shadow-slate-900/5 backdrop-blur-md"
            : "border-white/10 bg-slate-900/60 backdrop-blur"
        }`}
      >
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-white shadow-md">
            <Radio className="h-4 w-4" />
            <span className="absolute inset-0 rounded-xl ring-2 ring-cyan-400/40 group-hover:animate-ping" />
          </span>
          <span
            className={`text-sm font-bold tracking-tight ${
              scrolled ? "text-slate-900" : "text-white"
            }`}
          >
            SignalDesk
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <li key={item.href} className="relative">
                <Link
                  href={item.href}
                  className={`relative flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? scrolled
                        ? "text-slate-900"
                        : "text-white"
                      : scrolled
                        ? "text-slate-500 hover:text-slate-900"
                        : "text-slate-300 hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-cyan-500/15 to-blue-500/15 ring-1 ring-cyan-400/30"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden items-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-3.5 py-2 text-sm font-semibold text-white shadow-md transition-transform hover:scale-[1.03] sm:flex"
          >
            Get Help
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className={`flex h-9 w-9 items-center justify-center rounded-lg md:hidden ${
              scrolled
                ? "bg-slate-100 text-slate-800"
                : "bg-white/10 text-white"
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl md:hidden"
          >
            {NAV.map((item) => {
              const active = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-slate-900 text-white"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="mt-1 flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-3 py-2.5 text-sm font-semibold text-white"
            >
              Get Help <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}