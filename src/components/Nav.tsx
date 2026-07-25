"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { List, X, CaretDown } from "@phosphor-icons/react";
import Logo from "./Logo";
import Avatar from "./Avatar";
import { useStore } from "@/lib/store";

const LINKS = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/topluluk", label: "Topluluk" },
  { href: "/kaynaklar", label: "Kaynaklar" },
  { href: "/iletisim", label: "İletişim" },
];

export default function Nav() {
  const pathname = usePathname();
  const router = useRouter();
  const { currentMember, isAdmin, logout } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const menuRef = useRef<HTMLDivElement>(null);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMobileOpen(false);
    setMenuOpen(false);
  }

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex">
          {LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className="font-display relative py-2 text-[13px] tracking-[0.08em] text-foreground-soft transition-colors hover:text-foreground"
              >
                {link.label.toUpperCase()}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          {currentMember ? (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="flex cursor-pointer items-center gap-2 border border-transparent py-1.5 pl-1.5 pr-2 transition-colors hover:border-border"
              >
                <Avatar member={currentMember} size={30} />
                <span className="font-display max-w-[110px] truncate text-[13px]">
                  {currentMember.name}
                </span>
                <CaretDown size={14} weight="bold" />
              </button>
              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="absolute right-0 mt-2 w-52 border border-border-strong bg-surface-raised py-1 shadow-[4px_4px_0_0_var(--border-strong)]"
                  >
                    {isAdmin && (
                      <Link
                        href="/yonetim"
                        className="font-display block px-4 py-2.5 text-[13px] tracking-wide hover:bg-accent-soft"
                      >
                        Yönetim Paneli
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        logout();
                        router.push("/");
                      }}
                      className="font-display block w-full cursor-pointer px-4 py-2.5 text-left text-[13px] tracking-wide hover:bg-accent-soft"
                    >
                      Çıkış Yap
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <>
              <Link
                href="/giris"
                className="font-display text-[13px] tracking-[0.08em] text-foreground-soft hover:text-foreground"
              >
                GİRİŞ
              </Link>
              <Link
                href="/uye-ol"
                className="font-display border border-foreground px-4 py-2 text-[13px] tracking-[0.08em] transition-colors hover:bg-foreground hover:text-background"
              >
                ÜYE OL
              </Link>
            </>
          )}
        </div>

        <button
          className="cursor-pointer lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
        >
          {mobileOpen ? <X size={24} /> : <List size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-b border-border bg-background lg:hidden"
          >
            <div className="flex flex-col px-6 py-4">
              {LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-display border-b border-border py-3 text-[13px] tracking-[0.08em]"
                >
                  {link.label.toUpperCase()}
                </Link>
              ))}
              <div className="mt-4 flex flex-col gap-3">
                {currentMember ? (
                  <>
                    {isAdmin && (
                      <Link
                        href="/yonetim"
                        className="font-display border border-foreground px-4 py-2.5 text-center text-[13px] tracking-[0.08em]"
                      >
                        YÖNETİM PANELİ
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        logout();
                        router.push("/");
                      }}
                      className="font-display cursor-pointer border border-border px-4 py-2.5 text-[13px] tracking-[0.08em]"
                    >
                      ÇIKIŞ YAP
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/giris"
                      className="font-display border border-border px-4 py-2.5 text-center text-[13px] tracking-[0.08em]"
                    >
                      GİRİŞ
                    </Link>
                    <Link
                      href="/uye-ol"
                      className="font-display border border-foreground bg-foreground px-4 py-2.5 text-center text-[13px] tracking-[0.08em] text-background"
                    >
                      ÜYE OL
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
