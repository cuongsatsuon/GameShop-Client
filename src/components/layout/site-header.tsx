"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Menu, Moon, Plus, Search, Sun, Wallet, X } from "lucide-react";
import { mainNav, navGreeting } from "@/config/site";
import { BrandLogo } from "@/components/ui/brand-logo";
import { Blossom } from "@/components/ui/tet-decor";
import { cn, formatVND } from "@/lib/utils";
import { clearTokenCookie } from "@/lib/auth-client";
import type { SessionUser } from "@/lib/auth";

/** Light ↔ dark (lacquer red) toggle, persisted in localStorage. */
function ThemeToggle({ className }: { className?: string }) {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("vr-theme", next ? "dark" : "light");
    } catch {
      /* storage blocked — theme still applies for this visit */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Chuyển sang giao diện Sáng" : "Chuyển sang giao diện Tối"}
      className={cn("btn-ghost grid h-9 w-9 shrink-0 place-items-center rounded-[0.6rem] transition-colors hover:border-[#ffd24a]", className)}
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

const pill = "inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-[0.6rem] px-3 text-sm font-bold transition-all";

export function SiteHeader({ user }: { user: SessionUser | null }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => {
    if (href.includes("?")) return false;
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
  };

  function handleLogout() {
    clearTokenCookie();
    setOpen(false);
    router.push("/");
    router.refresh();
  }

  const searchBox = (
    <form action="/nick" role="search" className="relative w-full">
      <label htmlFor="site-search" className="sr-only">
        Tìm sản phẩm
      </label>
      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#eeb08f]" />
      <input
        id="site-search"
        name="q"
        type="search"
        placeholder="Tìm account, vật phẩm, mã sản phẩm…"
        className="h-10 w-full rounded-[0.7rem] border border-[#d0663f] bg-[#6c0d13] pl-10 pr-3 text-sm text-[#fff8ec] placeholder:text-[#eeb08f] transition focus:border-[#ffd24a] focus:outline-none focus:ring-2 focus:ring-[#ffd24a]/30"
      />
    </form>
  );

  return (
    <header className="on-red sticky top-0 z-50 border-b-2 border-[#ffd24a]/70 bg-gradient-to-b from-[#6b0a10] to-[#7f0f15] shadow-lg shadow-black/25">
      <div className="container-page flex h-16 items-center gap-2 sm:gap-3">
        <BrandLogo withTagline={false} />

        <div className="mx-auto hidden w-full max-w-md md:block">{searchBox}</div>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <ThemeToggle />

          <Link href="/account/recharge" className={cn(pill, "btn-gold hidden md:inline-flex")}>
            <Plus className="h-4 w-4" /> Nạp tiền
          </Link>

          {user ? (
            <div className="hidden items-center gap-2 md:flex">
              <Link href="/account" className={cn(pill, "btn-ghost hover:border-[#ffd24a]")}>
                <Wallet className="h-4 w-4 text-[#ffd24a]" />
                {formatVND(user.balance)}
              </Link>
              <Link href="/account" className="max-w-[9rem] truncate text-sm font-semibold hover:text-[#ffd24a]">
                {user.displayName}
              </Link>
              <button type="button" onClick={handleLogout} className={cn(pill, "btn-ghost px-2.5")} aria-label="Đăng xuất">
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <Link href="/login" className={cn(pill, "btn-ghost px-2.5 hover:border-[#ffd24a]")}>
                Đăng nhập
              </Link>
              <Link href="/register" className={cn(pill, "btn-gold px-2.5")}>
                Đăng ký
              </Link>
            </div>
          )}

          <button
            type="button"
            className="btn-ghost grid h-9 w-9 place-items-center rounded-[0.6rem] lg:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop nav row */}
      <nav aria-label="Danh mục chính" className="hidden border-t border-[#ffd24a]/25 bg-[#5e0b10]/60 lg:block">
        <div className="container-page flex items-center">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative whitespace-nowrap px-3 py-3 text-sm font-medium transition-colors",
                isActive(item.href) ? "text-[#ffd24a]" : "text-[#fff8ec]/90 hover:text-[#ffd24a]"
              )}
            >
              {item.label}
              {isActive(item.href) && (
                <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-[#ffd24a]" />
              )}
            </Link>
          ))}
          <span className="ml-auto flex items-center gap-1.5 text-xs font-medium text-[#ffe3c2]">
            <Blossom className="h-4 w-4" /> {navGreeting} <Blossom className="h-4 w-4" />
          </span>
        </div>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-[#ffd24a]/25 bg-[#5e0b10] lg:hidden">
          <div className="container-page space-y-1 py-4">
            <div className="mb-3 md:hidden">{searchBox}</div>
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "block rounded-lg px-3 py-2.5 text-sm font-medium",
                  isActive(item.href) ? "bg-[#8a1218] text-[#ffd24a]" : "text-[#fff8ec]/90 hover:bg-[#8a1218]/60"
                )}
              >
                {item.label}
              </Link>
            ))}
            {user ? (
              <div className="space-y-2 pt-3">
                <Link
                  href="/account"
                  onClick={() => setOpen(false)}
                  className="btn-ghost flex items-center justify-between rounded-lg px-3 py-2 text-sm"
                >
                  <span className="font-medium">{user.displayName}</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <Wallet className="h-4 w-4 text-[#ffd24a]" />
                    {formatVND(user.balance)}
                  </span>
                </Link>
                <div className="grid grid-cols-2 gap-2">
                  <Link href="/account/recharge" onClick={() => setOpen(false)} className={cn(pill, "btn-gold justify-center")}>
                    <Plus className="h-4 w-4" /> Nạp tiền
                  </Link>
                  <button type="button" onClick={handleLogout} className={cn(pill, "btn-ghost justify-center")}>
                    <LogOut className="h-4 w-4" /> Đăng xuất
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-3">
                <Link href="/login" onClick={() => setOpen(false)} className={cn(pill, "btn-ghost justify-center")}>
                  Đăng nhập
                </Link>
                <Link href="/register" onClick={() => setOpen(false)} className={cn(pill, "btn-gold justify-center")}>
                  Đăng ký
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
