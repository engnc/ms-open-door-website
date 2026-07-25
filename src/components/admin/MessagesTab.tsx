"use client";

import { useStore } from "@/lib/store";
import { timeAgo } from "@/lib/format";

export default function MessagesTab() {
  const { messages } = useStore();

  if (messages.length === 0) {
    return <p className="text-muted">Henüz iletişim mesajı yok.</p>;
  }

  return (
    <div className="divide-y divide-border border border-border bg-surface">
      {messages.map((msg) => (
        <div key={msg.id} className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-display text-[13px]">{msg.name}</span>
              <span className="ml-2 text-[12px] text-muted">{msg.email}</span>
            </div>
            <span className="text-[12px] text-muted">{timeAgo(msg.createdAt)}</span>
          </div>
          <p className="font-display mt-2 text-[13px] tracking-wide text-accent">
            {msg.subject}
          </p>
          <p className="mt-1 text-[14px] leading-relaxed text-foreground-soft">
            {msg.message}
          </p>
        </div>
      ))}
    </div>
  );
}
