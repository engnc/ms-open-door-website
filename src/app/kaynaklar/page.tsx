"use client";

import { useMemo, useState } from "react";
import { Plus } from "@phosphor-icons/react";
import { useStore } from "@/lib/store";
import Reveal from "@/components/Reveal";
import Modal from "@/components/Modal";
import ResourceForm, {
  ResourceFormValues,
} from "@/components/resources/ResourceForm";
import ResourceCard from "@/components/resources/ResourceCard";

export default function Resources() {
  const { resources, isAdmin, addResource } = useStore();
  const [open, setOpen] = useState(false);
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const tags = useMemo(
    () => Array.from(new Set(resources.map((r) => r.tag))),
    [resources]
  );
  const filtered = activeTag
    ? resources.filter((r) => r.tag === activeTag)
    : resources;

  function handleCreate(values: ResourceFormValues) {
    addResource(values);
    setOpen(false);
  }

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-6 py-14">
      <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-display text-[13px] tracking-[0.25em] text-muted">
            KAYNAKLAR
          </p>
          <h1 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            BİLGİ GÜÇLENDİRİR.
          </h1>
          <p className="mt-3 max-w-lg text-foreground-soft">
            MS ile yaşamla ilgili rehberler, deneyimler ve uzman katkılı
            yazılar.
          </p>
        </div>
        {isAdmin && (
          <button
            onClick={() => setOpen(true)}
            className="font-display flex shrink-0 cursor-pointer items-center gap-2 border border-foreground bg-foreground px-5 py-2.5 text-[12px] tracking-[0.1em] text-background transition-colors hover:bg-transparent hover:text-foreground"
          >
            <Plus size={15} /> YENİ KAYNAK EKLE
          </button>
        )}
      </Reveal>

      {tags.length > 0 && (
        <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-2">
          <button
            onClick={() => setActiveTag(null)}
            className={`font-display cursor-pointer border px-3 py-1.5 text-[12px] tracking-[0.08em] transition-colors ${
              activeTag === null
                ? "border-foreground bg-foreground text-background"
                : "border-border text-foreground-soft hover:border-foreground"
            }`}
          >
            TÜMÜ
          </button>
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`font-display cursor-pointer border px-3 py-1.5 text-[12px] tracking-[0.08em] transition-colors ${
                activeTag === tag
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-foreground-soft hover:border-foreground"
              }`}
            >
              {tag.toUpperCase()}
            </button>
          ))}
        </Reveal>
      )}

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((resource, i) => (
          <Reveal key={resource.id} delay={Math.min(i * 0.05, 0.2)}>
            <ResourceCard resource={resource} />
          </Reveal>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-16 text-center text-muted">
          Bu etikette henüz kaynak yok.
        </p>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Yeni Kaynak Ekle">
        <ResourceForm onSubmit={handleCreate} onCancel={() => setOpen(false)} />
      </Modal>
    </div>
  );
}
