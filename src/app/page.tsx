"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ChatsCircle,
  BookOpen,
  EnvelopeSimple,
  ArrowRight,
} from "@phosphor-icons/react";
import Reveal from "@/components/Reveal";
import DoorArt from "@/components/DoorArt";
import Avatar from "@/components/Avatar";
import { useStore } from "@/lib/store";
import { timeAgo } from "@/lib/format";

const FEATURES = [
  {
    href: "/topluluk",
    icon: ChatsCircle,
    title: "Topluluk",
    text: "Deneyimlerinizi paylaşın, birbirinizden öğrenin, yalnız olmadığınızı hissedin.",
  },
  {
    href: "/kaynaklar",
    icon: BookOpen,
    title: "Kaynaklar",
    text: "Uzman katkılı yazılar ve rehberlerle MS hakkında güvenilir bilgiye ulaşın.",
  },
  {
    href: "/iletisim",
    icon: EnvelopeSimple,
    title: "İletişim",
    text: "Sorularınız mı var? Bize her zaman ulaşabilirsiniz.",
  },
];

export default function Home() {
  const { posts, members } = useStore();
  const latestPost = posts[0];
  const author = latestPost ? members.find((m) => m.id === latestPost.authorId) : null;

  return (
    <div className="flex flex-1 flex-col">
      <section className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-6 py-16 md:py-24 lg:grid-cols-2 lg:gap-20">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-display text-[13px] tracking-[0.25em] text-accent"
          >
            MS HASTALARI İÇİN BİLGİ VE DAYANIŞMA
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display mt-5 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
          >
            KAPILAR
            <br />
            <span className="[word-spacing:-0.35em]">HER ZAMAN</span>
            <br />
            VARDIR.
            <span className="mt-3 block text-lg font-normal normal-case tracking-normal [word-spacing:normal] text-foreground-soft sm:text-xl lg:text-2xl">
              Yeter ki cesaretin olsun açıp içeri girmeye.
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-7 max-w-md text-lg leading-relaxed text-foreground-soft"
          >
            MS Open Doors; Multiple Skleroz ile yaşayan insanların
            birbirini bulabildiği, öğrendiği ve birlikte güçlendiği bir
            topluluktur.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/uye-ol"
              className="font-display group flex items-center gap-2 border border-foreground bg-foreground px-6 py-3 text-[13px] tracking-[0.1em] text-background transition-colors hover:bg-transparent hover:text-foreground"
            >
              TOPLULUĞA KATIL
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/hakkimizda"
              className="font-display text-[13px] tracking-[0.1em] text-foreground-soft underline decoration-border underline-offset-8 hover:text-foreground hover:decoration-accent"
            >
              HAKKIMIZDA
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <DoorArt />
        </motion.div>
      </section>

      <section className="hairline mx-6 max-w-6xl py-14 md:mx-auto md:px-6">
        <Reveal>
          <p className="font-display max-w-3xl text-xl leading-relaxed tracking-tight sm:text-2xl">
            “BİRBİRİMİZİ BULMAK İÇİN. ANLAMAK İÇİN. BİRLİKTE GÜÇLENMEK İÇİN.
            <span className="text-accent"> YOU WON&apos;T BE ALONE.</span>”
          </p>
        </Reveal>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-8">
        <div className="grid grid-cols-1 gap-px overflow-hidden border border-border-strong bg-border-strong sm:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.href} delay={i * 0.08}>
              <Link
                href={f.href}
                className="group flex h-full flex-col gap-4 bg-background p-8 transition-colors hover:bg-surface"
              >
                <f.icon
                  size={28}
                  weight="thin"
                  className="text-accent transition-transform group-hover:-translate-y-0.5"
                />
                <h3 className="font-display text-[15px] tracking-[0.1em]">
                  {f.title.toUpperCase()}
                </h3>
                <p className="text-[15px] leading-relaxed text-foreground-soft">
                  {f.text}
                </p>
                <span className="font-display mt-auto flex items-center gap-1 text-[12px] tracking-[0.1em] text-muted group-hover:text-accent">
                  KEŞFET <ArrowRight size={12} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {latestPost && author && (
        <section className="mx-auto w-full max-w-6xl px-6 py-16">
          <Reveal>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[13px] tracking-[0.2em] text-muted">
                TOPLULUKTAN
              </h2>
              <Link
                href="/topluluk"
                className="font-display text-[12px] tracking-[0.1em] text-accent hover:underline"
              >
                TÜMÜNÜ GÖR
              </Link>
            </div>
            <div className="mt-6 border border-border bg-surface p-7">
              <div className="flex items-center gap-3">
                <Avatar member={author} size={38} />
                <div>
                  <p className="font-display text-[13px]">{author.name}</p>
                  <p className="text-[12px] text-muted">
                    {timeAgo(latestPost.createdAt)}
                  </p>
                </div>
              </div>
              <p className="mt-4 leading-relaxed text-foreground-soft">
                {latestPost.content}
              </p>
            </div>
          </Reveal>
        </section>
      )}

      <section className="hairline mx-auto w-full max-w-6xl px-6 py-20 text-center">
        <Reveal>
          <h2 className="font-display text-2xl tracking-tight sm:text-3xl">
            YALNIZ YÜRÜMEK ZORUNDA DEĞİLSİN.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-foreground-soft">
            Bugün topluluğumuza katıl, deneyimlerini paylaş ve aynı yoldan
            geçen insanlarla tanış.
          </p>
          <Link
            href="/uye-ol"
            className="font-display mt-8 inline-flex items-center gap-2 border border-foreground px-7 py-3 text-[13px] tracking-[0.1em] transition-colors hover:bg-foreground hover:text-background"
          >
            ÜCRETSİZ ÜYE OL
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
