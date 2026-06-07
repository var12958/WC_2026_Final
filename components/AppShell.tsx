"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { ReactNode } from "react";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Schedule", href: "/schedule" },
  { label: "Live", href: "/live" },
  { label: "Standings", href: "/standings" },
  { label: "Predictions", href: "/predictions" },
  { label: "My Team", href: "/myteam" },
  { label: "Stats", href: "/stats" }
];

const nationAccent = "#00bfa6";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  // Don't show nav on login page
  if (pathname === "/login") {
    return <main className="relative z-10 min-h-screen text-white">{children}</main>;
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#050505]/48 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-3 sm:px-6">
          <div className="flex flex-1 items-center justify-center gap-8 text-center text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white/58 md:text-xs">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group relative flex h-full items-center justify-center px-4 transition-colors hover:text-white"
                  style={{ color: active ? "rgba(255,255,255,0.94)" : undefined }}
                >
                  <span className="truncate">{item.label}</span>
                  <span
                    className="absolute bottom-0 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full transition-opacity"
                    style={{ backgroundColor: nationAccent, opacity: active ? 1 : 0 }}
                  />
                </Link>
              );
            })}
          </div>
          <button
            onClick={handleLogout}
            className="ml-4 px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-wider text-white/60 hover:text-white border border-white/20 rounded transition-colors hover:border-[#00bfa6]"
            title="Logout"
          >
            Logout
          </button>
        </nav>
      </header>
      <main className="relative z-10 min-h-screen text-white">{children}</main>
      <nav className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-7 border-t border-white/10 bg-[#050505]/70 px-1 py-2 backdrop-blur-xl md:hidden">
        {navItems.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative flex min-h-10 items-center justify-center px-1 text-center text-[0.58rem] font-semibold uppercase tracking-normal text-white/54"
              style={{ color: active ? "#ffffff" : undefined }}
            >
              <span className="truncate">{item.label}</span>
              {active ? <span className="absolute top-0 h-0.5 w-5 rounded-full bg-[#00bfa6]" /> : null}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
