"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import Reveal from "@/components/Reveal";

export default function Register() {
  const { register } = useStore();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== confirm) {
      setError("Şifreler eşleşmiyor.");
      return;
    }
    const result = register(name, email, password);
    if (!result.ok) {
      setError(result.error ?? "Kayıt oluşturulamadı.");
      return;
    }
    router.push("/topluluk");
  }

  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-6 py-16">
      <Reveal>
        <p className="font-display text-[13px] tracking-[0.25em] text-muted">
          ÜYE OL
        </p>
        <h1 className="font-display mt-3 text-3xl font-bold tracking-tight">
          TOPLULUĞA KATIL.
        </h1>
        <p className="mt-3 text-foreground-soft">
          Ücretsiz üyelik ile topluluk sayfasında paylaşım yapabilir,
          yorum bırakabilir ve beğenebilirsiniz.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="font-display block text-[12px] tracking-[0.1em] text-muted">
              AD SOYAD
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 w-full border border-border bg-background px-3 py-2.5 text-[15px] focus:border-accent focus:outline-none"
            />
          </div>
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
          <div>
            <label className="font-display block text-[12px] tracking-[0.1em] text-muted">
              ŞİFRE (TEKRAR)
            </label>
            <input
              required
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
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
            ÜYE OL
          </button>
        </form>

        <p className="mt-6 text-center text-[14px] text-foreground-soft">
          Zaten üye misin?{" "}
          <Link href="/giris" className="text-accent underline">
            Giriş yap
          </Link>
        </p>
      </Reveal>
    </div>
  );
}
