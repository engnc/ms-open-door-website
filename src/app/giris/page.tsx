"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Info } from "@phosphor-icons/react";
import { useStore } from "@/lib/store";
import Reveal from "@/components/Reveal";

export default function Login() {
  const { login } = useStore();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = login(email, password);
    if (!result.ok) {
      setError(result.error ?? "Giriş yapılamadı.");
      return;
    }
    router.push("/topluluk");
  }

  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-6 py-16">
      <Reveal>
        <p className="font-display text-[13px] tracking-[0.25em] text-muted">
          GİRİŞ
        </p>
        <h1 className="font-display mt-3 text-3xl font-bold tracking-tight">
          TEKRAR HOŞ GELDİN.
        </h1>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="font-display block text-[12px] tracking-[0.1em] text-muted">
              E-POSTA
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full border border-border bg-background px-3 py-2.5 text-[15px] focus:border-accent focus:outline-none"
            />
          </div>
          <div>
            <label className="font-display block text-[12px] tracking-[0.1em] text-muted">
              ŞİFRE
            </label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full border border-border bg-background px-3 py-2.5 text-[15px] focus:border-accent focus:outline-none"
            />
          </div>

          {error && (
            <p className="border border-accent/40 bg-accent-soft px-3 py-2 text-[13px] text-accent">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="font-display w-full cursor-pointer border border-foreground bg-foreground px-5 py-3 text-[13px] tracking-[0.1em] text-background transition-colors hover:bg-transparent hover:text-foreground"
          >
            GİRİŞ YAP
          </button>
        </form>

        <p className="mt-6 text-center text-[14px] text-foreground-soft">
          Henüz üye değil misin?{" "}
          <Link href="/uye-ol" className="text-accent underline">
            Üye ol
          </Link>
        </p>

        <div className="mt-8 flex items-start gap-2 border border-border bg-surface px-4 py-3 text-[12px] leading-relaxed text-muted">
          <Info size={16} className="mt-0.5 shrink-0" />
          <span>
            Demo veri seti: <strong className="text-foreground-soft">admin@msopendoors.com</strong> /{" "}
            <strong className="text-foreground-soft">admin123</strong> ile yönetici olarak,
            ya da <strong className="text-foreground-soft">elif@example.com</strong> /{" "}
            <strong className="text-foreground-soft">demo1234</strong> ile üye olarak giriş
            yapabilirsiniz.
          </span>
        </div>
      </Reveal>
    </div>
  );
}
