"use client";

import { useRef, useState } from "react";
import { Image as ImageIcon, X } from "@phosphor-icons/react";
import { useStore } from "@/lib/store";
import { readFileAsDataUrl } from "@/lib/format";
import Avatar from "@/components/Avatar";

export default function PostComposer() {
  const { currentMember, addPost } = useStore();
  const [content, setContent] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  if (!currentMember) return null;

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataUrl(file);
    setImage(dataUrl);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim()) return;
    setSubmitting(true);
    addPost(content, image);
    setContent("");
    setImage(null);
    if (fileRef.current) fileRef.current.value = "";
    setSubmitting(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-border bg-surface p-5"
    >
      <div className="flex gap-3">
        <Avatar member={currentMember} size={38} />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Bugün nasılsın? Deneyimini toplulukla paylaş..."
          rows={3}
          className="min-h-[72px] w-full resize-none bg-transparent text-[15px] leading-relaxed placeholder:text-muted focus:outline-none"
        />
      </div>

      {image && (
        <div className="relative mt-3 ml-[50px] w-fit">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt="Eklenen görsel önizlemesi"
            className="max-h-56 border border-border object-cover"
          />
          <button
            type="button"
            onClick={() => {
              setImage(null);
              if (fileRef.current) fileRef.current.value = "";
            }}
            className="absolute -right-2 -top-2 flex h-6 w-6 cursor-pointer items-center justify-center border border-border-strong bg-background"
            aria-label="Görseli kaldır"
          >
            <X size={12} />
          </button>
        </div>
      )}

      <div className="mt-3 flex items-center justify-between border-t border-border pt-3 pl-[50px]">
        <label className="flex cursor-pointer items-center gap-2 text-[13px] text-muted hover:text-accent">
          <ImageIcon size={18} weight="thin" />
          Görsel Ekle
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="hidden"
          />
        </label>
        <button
          type="submit"
          disabled={!content.trim() || submitting}
          className="font-display cursor-pointer border border-foreground px-5 py-2 text-[12px] tracking-[0.1em] transition-colors hover:bg-foreground hover:text-background disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-foreground"
        >
          PAYLAŞ
        </button>
      </div>
    </form>
  );
}
