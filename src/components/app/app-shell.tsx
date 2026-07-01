"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Bell, Menu, X, LogOut, ArrowLeft, type LucideIcon } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import type { Accent } from "@/lib/data/types";

export interface NavItem {
  label: string;
  href: string;
  Icon: LucideIcon;
  badge?: number;
}

interface AppShellProps {
  nav: NavItem[];
  user: { name: string; role: string; accent: Accent };
  notifications?: number;
  children: React.ReactNode;
}

export function AppShell({ nav, user, notifications = 0, children }: AppShellProps) {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const reduce = useReducedMotion();

  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) => pathname === href;

  const NavLinks = ({ onNavigate }: { onNavigate?: () => void }) => (
    <nav className="flex flex-1 flex-col gap-1" aria-label="Dashboard">
      {nav.map((item) => {
        const active = isActive(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "group flex items-center gap-3 rounded-card px-3 py-2.5 text-sm font-medium transition-colors duration-150",
              active ? "bg-ink-900 text-canvas" : "text-ink-600 hover:bg-ink-100 hover:text-ink-900",
            )}
          >
            <item.Icon className={cn("h-4.5 w-4.5 shrink-0", active ? "text-canvas" : "text-ink-400 group-hover:text-ink-700")} strokeWidth={1.75} />
            <span className="flex-1">{item.label}</span>
            {item.badge ? (
              <span className={cn("rounded-full px-2 py-0.5 font-mono text-[10px] tabular", active ? "bg-canvas/20 text-canvas" : "bg-ink-200 text-ink-600")}>
                {item.badge}
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );

  const SidebarFooter = ({ onNavigate }: { onNavigate?: () => void }) => (
    <div className="mt-auto space-y-1 border-t border-ink-100 pt-3">
      <Link
        href="/"
        onClick={onNavigate}
        className="flex items-center gap-3 rounded-card px-3 py-2.5 text-sm font-medium text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-900"
      >
        <ArrowLeft className="h-4.5 w-4.5 text-ink-400" strokeWidth={1.75} />
        Back to site
      </Link>
      <Link
        href="/login"
        onClick={onNavigate}
        className="flex items-center gap-3 rounded-card px-3 py-2.5 text-sm font-medium text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-900"
      >
        <LogOut className="h-4.5 w-4.5 text-ink-400" strokeWidth={1.75} />
        Log out
      </Link>
    </div>
  );

  return (
    <div className="min-h-svh bg-ink-50/50">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-ink-200 bg-canvas px-4 py-6 lg:flex">
        <div className="px-2">
          <Logo />
        </div>
        <div className="mt-8 flex flex-1 flex-col">
          <NavLinks />
          <SidebarFooter />
        </div>
      </aside>

      <div className="lg:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-ink-200 bg-canvas/80 px-5 backdrop-blur-xl sm:px-8">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="press -ml-2 inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-900 lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          </button>

          <div className="lg:hidden">
            <Logo />
          </div>

          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <Link
              href="/dashboard"
              className="press relative inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-600 ring-1 ring-inset ring-ink-200 transition-colors hover:bg-ink-100 hover:text-ink-900"
              aria-label={`Notifications${notifications ? `, ${notifications} new` : ""}`}
            >
              <Bell className="h-4.5 w-4.5" strokeWidth={1.75} />
              {notifications > 0 && (
                <span className="absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-live px-1 font-mono text-[9px] font-semibold text-canvas">
                  {notifications}
                </span>
              )}
            </Link>
            <div className="flex items-center gap-2.5">
              <Avatar name={user.name} accent={user.accent} size={36} />
              <div className="hidden sm:block">
                <p className="text-sm font-semibold leading-tight tracking-tight">{user.name}</p>
                <p className="text-[11px] leading-tight text-ink-500">{user.role}</p>
              </div>
            </div>
          </div>
        </header>

        <main id="main" className="px-5 py-8 sm:px-8 sm:py-10">{children}</main>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 lg:hidden" initial="hidden" animate="show" exit="hidden">
            <motion.div
              className="absolute inset-0 bg-ink-900/30 backdrop-blur-sm"
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="absolute inset-y-0 left-0 flex w-72 max-w-[85%] flex-col border-r border-ink-200 bg-canvas px-4 py-6"
              variants={{ hidden: { x: reduce ? 0 : "-100%" }, show: { x: 0 } }}
              transition={{ duration: 0.36, ease: [0.32, 0.72, 0, 1] }}
            >
              <div className="flex items-center justify-between px-2">
                <Logo />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="press inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-900"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" strokeWidth={1.75} />
                </button>
              </div>
              <div className="mt-8 flex flex-1 flex-col">
                <NavLinks onNavigate={() => setOpen(false)} />
                <SidebarFooter onNavigate={() => setOpen(false)} />
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
