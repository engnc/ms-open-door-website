"use client";

import { useState } from "react";
import { Plus, PencilSimple, Trash } from "@phosphor-icons/react";
import { useStore } from "@/lib/store";
import { timeAgo } from "@/lib/format";
import Modal from "@/components/Modal";
import ResourceForm, {
  ResourceFormValues,
} from "@/components/resources/ResourceForm";
import type { Resource } from "@/lib/types";

export default function ResourcesTab() {
  const { resources, addResource, updateResource, deleteResource } = useStore();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Resource | null>(null);

  function handleCreate(values: ResourceFormValues) {
    addResource(values);
    setOpen(false);
  }

  function handleUpdate(values: ResourceFormValues) {
    if (!editing) return;
    updateResource(editing.id, values);
    setEditing(null);
  }

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <button
          onClick={() => setOpen(true)}
          className="font-display flex cursor-pointer items-center gap-2 border border-foreground bg-foreground px-4 py-2 text-[12px] tracking-[0.1em] text-background transition-colors hover:bg-transparent hover:text-foreground"
        >
          <Plus size={15} /> YENİ KAYNAK
        </button>
      </div>

      <div className="divide-y divide-border border border-border bg-surface">
        {resources.map((r) => (
          <div key={r.id} className="flex items-center justify-between gap-4 p-5">
            <div>
              <span className="font-display block text-[13px]">{r.title}</span>
              <span className="text-[12px] text-muted">
                {r.tag} · {timeAgo(r.createdAt)}
              </span>
            </div>
            <div className="flex shrink-0 gap-3">
              <button
                onClick={() => setEditing(r)}
                className="flex cursor-pointer items-center gap-1.5 text-[12px] text-muted hover:text-accent"
              >
                <PencilSimple size={15} /> Düzenle
              </button>
              <button
                onClick={() => {
                  if (confirm("Bu kaynağı silmek istediğinize emin misiniz?")) {
                    deleteResource(r.id);
                  }
                }}
                className="flex cursor-pointer items-center gap-1.5 text-[12px] text-muted hover:text-accent"
              >
                <Trash size={15} /> Sil
              </button>
            </div>
          </div>
        ))}
        {resources.length === 0 && (
          <p className="p-5 text-muted">Henüz kaynak eklenmedi.</p>
        )}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Yeni Kaynak Ekle">
        <ResourceForm onSubmit={handleCreate} onCancel={() => setOpen(false)} />
      </Modal>

      <Modal
        open={!!editing}
        onClose={() => setEditing(null)}
        title="Kaynağı Düzenle"
      >
        {editing && (
          <ResourceForm
            initial={editing}
            onSubmit={handleUpdate}
            onCancel={() => setEditing(null)}
            submitLabel="KAYDET"
          />
        )}
      </Modal>
    </div>
  );
}
