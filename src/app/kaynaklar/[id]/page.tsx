"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, PencilSimple, Trash } from "@phosphor-icons/react";
import { useStore } from "@/lib/store";
import { timeAgo } from "@/lib/format";
import Reveal from "@/components/Reveal";
import Modal from "@/components/Modal";
import ResourceForm, {
  ResourceFormValues,
} from "@/components/resources/ResourceForm";

export default function ResourceDetail() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { resources, isAdmin, updateResource, deleteResource } = useStore();
  const [editing, setEditing] = useState(false);

  const resource = resources.find((r) => r.id === params.id);

  if (!resource) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
        <p className="font-display text-lg">Bu kaynak bulunamadı.</p>
        <Link
          href="/kaynaklar"
          className="font-display mt-6 inline-flex items-center gap-2 border border-foreground px-5 py-2.5 text-[12px] tracking-[0.1em]"
        >
          <ArrowLeft size={14} /> KAYNAKLARA DÖN
        </Link>
      </div>
    );
  }

  function handleUpdate(values: ResourceFormValues) {
    updateResource(resource!.id, values);
    setEditing(false);
  }

  function handleDelete() {
    if (!confirm("Bu kaynağı silmek istediğinize emin misiniz?")) return;
    deleteResource(resource!.id);
    router.push("/kaynaklar");
  }

  return (
    <div className="mx-auto w-full max-w-2xl flex-1 px-6 py-14">
      <Reveal>
        <Link
          href="/kaynaklar"
          className="font-display flex items-center gap-2 text-[12px] tracking-[0.1em] text-muted hover:text-foreground"
        >
          <ArrowLeft size={14} /> KAYNAKLARA DÖN
        </Link>

        <div className="mt-6 flex items-center justify-between">
          <span className="font-display border border-border px-2 py-1 text-[11px] tracking-[0.1em] text-muted">
            {resource.tag.toUpperCase()}
          </span>
          {isAdmin && (
            <div className="flex gap-3">
              <button
                onClick={() => setEditing(true)}
                className="flex cursor-pointer items-center gap-1.5 text-[12px] text-muted hover:text-accent"
              >
                <PencilSimple size={15} /> Düzenle
              </button>
              <button
                onClick={handleDelete}
                className="flex cursor-pointer items-center gap-1.5 text-[12px] text-muted hover:text-accent"
              >
                <Trash size={15} /> Sil
              </button>
            </div>
          )}
        </div>

        <h1 className="font-display mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          {resource.title}
        </h1>
        <p className="mt-3 text-[13px] text-muted">
          {timeAgo(resource.createdAt)}
        </p>

        {resource.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={resource.image}
            alt={resource.title}
            className="mt-8 max-h-[420px] w-full border border-border object-cover"
          />
        )}

        <div className="mt-8 space-y-5 whitespace-pre-wrap text-[17px] leading-loose text-foreground-soft">
          {resource.body}
        </div>
      </Reveal>

      <Modal open={editing} onClose={() => setEditing(false)} title="Kaynağı Düzenle">
        <ResourceForm
          initial={resource}
          onSubmit={handleUpdate}
          onCancel={() => setEditing(false)}
          submitLabel="KAYDET"
        />
      </Modal>
    </div>
  );
}
