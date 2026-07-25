"use client";

import { Key, UsersThree, Sun, CircleDashed, Leaf } from "@phosphor-icons/react";
import Reveal from "@/components/Reveal";
import DoorArt from "@/components/DoorArt";

const VALUES = [
  { icon: Key, label: "Açık Kapılar" },
  { icon: UsersThree, label: "Dayanışma" },
  { icon: Sun, label: "Umut" },
  { icon: CircleDashed, label: "Farkındalık" },
  { icon: Leaf, label: "Dönüşüm" },
];

export default function About() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="mx-auto w-full max-w-6xl px-6 pt-14">
        <Reveal>
          <p className="font-display text-[13px] tracking-[0.25em] text-muted">
            HAKKIMIZDA
          </p>
          <span className="mt-2 block h-[2px] w-10 bg-accent" />
        </Reveal>
      </div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-16 px-6 py-10 lg:grid-cols-2 lg:gap-20 lg:py-16">
        <div>
          <Reveal>
            <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
              MS OPEN DOORS
              <br />
              MANİFESTOSU
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <span className="mt-8 block h-px w-full bg-border-strong" />
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 space-y-6 leading-relaxed text-foreground-soft">
              <p>
                Bu site, Multiple Sclerosis ile yaşayan insanların
                birbirlerini bulabilmesi, anlaşabilmesi ve birlikte
                güçlenebilmesi için kurulmuştur.
              </p>
              <p>
                MS&apos;li insanlar, kendilerini dünyanın geri kalanından
                biraz ayrı hisseder.
                <br />
                Biz biliyoruz ki, yalnız yürümek zorunda değiliz.
              </p>
              <p>
                Kapılar her zaman vardır.
                <br />
                Yeter ki cesaretin olsun açıp içeri girmeye.
              </p>
              <p>
                Burada paylaşıyoruz, öğreniyoruz, tartışıyoruz,
                hatırlıyoruz, dönüyoruz ve dönüştürüyoruz.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="font-display mt-8 text-lg tracking-tight">
              YOU WON&apos;T BE ALONE.
            </p>
          </Reveal>

          <Reveal delay={0.25}>
            <span className="mt-8 block h-px w-full bg-border" />
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-6">
              {VALUES.map((v) => (
                <div key={v.label} className="flex flex-col items-center gap-2 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-border-strong">
                    <v.icon size={22} weight="thin" />
                  </span>
                  <span className="font-display text-[11px] tracking-[0.08em] text-muted">
                    {v.label.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="flex flex-col gap-10">
          <Reveal delay={0.15}>
            <DoorArt />
          </Reveal>

          <Reveal delay={0.25} className="space-y-6">
            <div className="flex items-start gap-4">
              <Sun size={22} weight="thin" className="mt-1 shrink-0 text-accent" />
              <p className="font-display text-[13px] leading-loose tracking-wide">
                BİRBİRİMİZİ
                <br />
                BULMAK İÇİN.
                <br />
                ANLAMAK İÇİN.
                <br />
                BİRLİKTE
                <br />
                GÜÇLENMEK İÇİN.
              </p>
            </div>
            <span className="block h-px w-full bg-border" />
            <p className="font-display text-[13px] leading-loose tracking-wide text-foreground-soft">
              ÖZGÜRLÜK
              <br />
              DAYANIŞMA
              <br />
              DÖNÜŞÜM
            </p>
            <span className="block h-px w-full bg-border" />
            <p className="font-display text-[13px] leading-loose tracking-wide text-foreground-soft">
              AÇIK KAPILAR.
              <br />
              AÇIK ZİHİNLER.
              <br />
              AÇIK YARINLAR.
            </p>
          </Reveal>
        </div>
      </div>

      <Reveal>
        <div className="mt-6 flex flex-col items-center justify-between gap-3 bg-foreground px-6 py-6 text-background sm:flex-row">
          <span className="font-display text-[12px] tracking-[0.15em]">
            MS OPEN DOORS
          </span>
          <span className="font-display text-[12px] tracking-[0.15em] text-accent">
            YOU WON&apos;T BE ALONE.
          </span>
          <span className="font-display text-[12px] tracking-[0.15em]">
            BİRLİKTE DAHA GÜÇLÜYÜZ.
          </span>
        </div>
      </Reveal>
    </div>
  );
}
