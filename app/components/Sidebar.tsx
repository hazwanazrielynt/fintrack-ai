"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { label: "Dashboard", href: "/" },
  { label: "Transactions", href: "/transactions" },
  { label: "Budgets", href: "/budgets" },
  { label: "Reports", href: "/reports" },
  { label: "AI Assistant", href: "/assistant" },
  { label: "Settings", href: "/settings" },
] as const;

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="md:hidden bg-white border-b border-pink-100 px-5 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-pink-500">
            FinTrack AI
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="px-3 py-2 rounded-xl bg-pink-50 text-pink-600 font-semibold text-sm hover:bg-pink-100 transition-colors"
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>

        {mobileOpen && (
          <nav aria-label="Mobile Navigation" className="mt-4 space-y-2">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "block bg-pink-100 text-pink-600 p-3 rounded-xl font-semibold transition-colors"
                      : "block text-gray-700 p-3 rounded-xl hover:bg-pink-50 hover:text-pink-600 transition-colors"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}
      </header>

      <aside className="hidden md:flex w-64 min-h-screen bg-white border-r border-pink-100 p-6 flex-col shrink-0">
        <Link href="/" className="text-2xl font-bold text-pink-500 block">
          FinTrack AI
        </Link>

        <nav aria-label="Sidebar Navigation" className="mt-12 space-y-4">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "block bg-pink-100 text-pink-600 p-3 rounded-xl font-semibold transition-colors"
                    : "block text-gray-700 p-3 rounded-xl hover:bg-pink-50 hover:text-pink-600 transition-colors"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-8">
          <div className="rounded-2xl bg-gradient-to-br from-pink-500 to-purple-500 p-4 text-white">
            <p className="text-xs font-semibold uppercase tracking-wider text-pink-100">
              Smart Finance
            </p>
            <p className="mt-1 text-sm font-medium">
              Track, budget &amp; grow with FinTrack AI
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
