"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EnvelopeSimple, CheckCircle } from "@phosphor-icons/react";
import { useStore } from "@/lib/store";
import Reveal from "@/components/Reveal";

export default function Contact() {
  const { addContactMessage } = useStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    addContactMessage({ name, email, subject, message });
    setSent(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  }

  return (
    <div className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 gap-16 px-6 py-14 lg:grid-cols-2 lg:gap-24">
      <Reveal>
        <p className="font-display text-[13px] tracking-[0.25em] text-muted">
          İLETİŞİM
        </p>
        <h1 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          BİZE ULAŞIN.
        </h1>
        <p className="mt-4 max-w-md leading-relaxed text-foreground-soft">
          Soru, öneri veya iş birliği talepleriniz için bize her zaman
          yazabilirsiniz. Mesajınızı en kısa sürede yanıtlıyoruz.
        </p>

        <div className="mt-10 flex items-center gap-3 border-t border-border pt-6">
          <span className="flex h-11 w-11 items-center justify-center border border-border-strong">
            <EnvelopeSimple size={19} weight="thin" />
          </span>
          <div>
            <p className="font-display text-[12px] tracking-[0.1em] text-muted">
              E-POSTA
            </p>
            <a
              href="mailto:info@msopendoors.com"
              className="text-[16px] hover:text-accent"
            >
              info@msopendoors.com
            </a>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.1} className="border border-border bg-surface p-7 sm:p-9">
        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div
              key="sent"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center py-10 text-center"
            >
              <CheckCircle size={40} weight="thin" className="text-accent" />
              <p className="font-display mt-4 text-[15px] tracking-wide">
                MESAJINIZ ALINDI
              </p>
              <p className="mt-2 max-w-xs text-[14px] text-foreground-soft">
                Bize ulaştığınız için teşekkür ederiz. En kısa sürede geri
                dönüş yapacağız.
              </p>
              <button
                onClick={() => setSent(false)}
                className="font-display mt-6 cursor-pointer border border-border px-5 py-2 text-[12px] tracking-[0.1em] hover:border-foreground"
              >
                YENİ MESAJ GÖNDER
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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
              </div>
              <div>
                <label className="font-display block text-[12px] tracking-[0.1em] text-muted">
                  KONU
                </label>
                <input
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1.5 w-full border border-border bg-background px-3 py-2.5 text-[15px] focus:border-accent focus:outline-none"
                />
              </div>
              <div>
                <label className="font-display block text-[12px] tracking-[0.1em] text-muted">
                  MESAJ
                </label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full resize-none border border-border bg-background px-3 py-2.5 text-[15px] leading-relaxed focus:border-accent focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="font-display w-full cursor-pointer border border-foreground bg-foreground px-5 py-3 text-[13px] tracking-[0.1em] text-background transition-colors hover:bg-transparent hover:text-foreground sm:w-auto"
              >
                GÖNDER
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </Reveal>
    </div>
  );
}
