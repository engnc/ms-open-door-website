"use client";

import { useRef, useState } from "react";
import { Image as ImageIcon, X } from "@phosphor-icons/react";
import { readFileAsDataUrl } from "@/lib/format";
import type { Resource } from "@/lib/types";

export interface ResourceFormValues {
  title: string;
  excerpt: string;
  body: string;
  tag: string;
  image: string | null;
}

export default function ResourceForm({
  initial,
  onSubmit,
  onCancel,
  submitLabel = "YAYINLA",
}: {
  initial?: Resource;
  onSubmit: (values: ResourceFormValues) => void;
  onCancel: () => void;
  submitLabel?: string;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [tag, setTag] = useState(initial?.tag ?? "");
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [body, setBody] = useState(initial?.body ?? "");
  const [image, setImage] = useState<string | null>(initial?.image ?? null);
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImage(await readFileAsDataUrl(file));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    onSubmit({ title, excerpt, body, tag, image });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="font-display block text-[12px] tracking-[0.1em] text-muted">
          BAŞLIK
        </label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="mt-1.5 w-full border border-border bg-background px-3 py-2.5 text-[15px] focus:border-accent focus:outline-none"
          placeholder="Örn. Yorgunlukla Baş Etme Stratejileri"
        />
      </div>

      <div>
        <label className="font-display block text-[12px] tracking-[0.1em] text-muted">
          ETİKET
        </label>
        <input
          value={tag}
          onChange={(e) => setTag(e.target.value)}
          className="mt-1.5 w-full border border-border bg-background px-3 py-2.5 text-[15px] focus:border-accent focus:outline-none"
          placeholder="Örn. Yaşam Kalitesi"
        />
      </div>

      <div>
        <label className="font-display block text-[12px] tracking-[0.1em] text-muted">
          KISA ÖZET
        </label>
        <textarea
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          rows={2}
          className="mt-1.5 w-full resize-none border border-border bg-background px-3 py-2.5 text-[15px] focus:border-accent focus:outline-none"
          placeholder="Liste görünümünde gösterilecek kısa açıklama"
        />
      </div>

      <div>
        <label className="font-display block text-[12px] tracking-[0.1em] text-muted">
          İÇERİK
        </label>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
          rows={8}
          className="mt-1.5 w-full border border-border bg-background px-3 py-2.5 text-[15px] leading-relaxed focus:border-accent focus:outline-none"
          placeholder="Kaynağın tam metnini buraya yazın..."
        />
      </div>

      <div>
        <label className="font-display block text-[12px] tracking-[0.1em] text-muted">
          KAPAK GÖRSELİ
        </label>
        {image ? (
          <div className="relative mt-2 w-fit">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image}
              alt="Kapak görseli önizlemesi"
              className="max-h-48 border border-border object-cover"
            />
            <button
              type="button"
              onClick={() => {
                setImage(null);
                if (fileRef.current) fileRef.current.value = "";
              }}
              className="absolute -right-2 -top-2 flex h-6 w-6 cursor-pointer items-center justify-center border border-border-strong bg-background"
            >
              <X size={12} />
            </button>
          </div>
        ) : (
          <label className="mt-2 flex w-fit cursor-pointer items-center gap-2 border border-dashed border-border px-4 py-3 text-[13px] text-muted hover:text-accent">
            <ImageIcon size={18} weight="thin" />
            Görsel Yükle
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="hidden"
            />
          </label>
        )}
      </div>

      <div className="flex justify-end gap-3 border-t border-border pt-5">
        <button
          type="button"
          onClick={onCancel}
          className="font-display cursor-pointer border border-border px-5 py-2.5 text-[12px] tracking-[0.1em]"
        >
          VAZGEÇ
        </button>
        <button
          type="submit"
          className="font-display cursor-pointer border border-foreground bg-foreground px-5 py-2.5 text-[12px] tracking-[0.1em] text-background transition-colors hover:bg-transparent hover:text-foreground"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
