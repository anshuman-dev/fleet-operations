"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Bot, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/",            label: "Dashboard",   icon: LayoutDashboard },
  { href: "/fleet",       label: "Fleet",        icon: Bot },
  { href: "/deployments", label: "Deployments",  icon: MapPin },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="w-[200px] shrink-0 flex flex-col h-full"
      style={{ background: "#111111" }}
    >
      {/* Logo */}
      <div className="px-5 pt-5 pb-4" style={{ borderBottom: "1px solid #222" }}>
        <div className="flex items-center gap-2.5">
          <div
            className="w-6 h-6 flex items-center justify-center"
            style={{ background: "#ffffff", borderRadius: 0 }}
          >
            <svg viewBox="0 0 12 12" fill="none" className="w-3.5 h-3.5">
              <rect x="1" y="1" width="4" height="4" fill="#111" />
              <rect x="7" y="1" width="4" height="4" fill="#111" />
              <rect x="1" y="7" width="4" height="4" fill="#111" />
              <rect x="7" y="7" width="4" height="4" fill="#444" />
            </svg>
          </div>
          <span
            className="text-[13px] font-semibold"
            style={{ color: "#ffffff", letterSpacing: "-0.03em" }}
          >
            Fleet Ops
          </span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-3 space-y-0.5">
        <p
          className="px-2 pt-1 pb-2 text-[10px] font-medium uppercase"
          style={{ color: "#555", letterSpacing: "0.08em" }}
        >
          Navigation
        </p>
        {nav.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-2.5 px-2 py-1.5 text-[13px] transition-colors"
              style={{
                background: active ? "#222222" : "transparent",
                color: active ? "#ffffff" : "#888888",
                borderRadius: 0,
              }}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={active ? 2 : 1.5} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4" style={{ borderTop: "1px solid #222" }}>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-live shrink-0" />
          <span className="text-[11px]" style={{ color: "#555" }}>Live · Milan HQ</span>
        </div>
      </div>
    </aside>
  );
}
