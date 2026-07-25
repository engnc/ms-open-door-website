"use client";

import { useState } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import Reveal from "@/components/Reveal";
import ResourcesTab from "@/components/admin/ResourcesTab";
import PostsTab from "@/components/admin/PostsTab";
import MembersTab from "@/components/admin/MembersTab";
import MessagesTab from "@/components/admin/MessagesTab";

const TABS = [
  { key: "resources", label: "Kaynaklar" },
  { key: "posts", label: "Topluluk Gönderileri" },
  { key: "members", label: "Üyeler" },
  { key: "messages", label: "İletişim Mesajları" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

export default function AdminPanel() {
  const { ready, isAdmin, resources, posts, members, messages } = useStore();
  const [tab, setTab] = useState<TabKey>("resources");

  if (!ready) {
    return <div className="flex-1" />;
  }

  if (!isAdmin) {
    return (
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-6 py-24 text-center">
        <p className="font-display text-lg">BU SAYFAYA ERİŞİM YETKİNİZ YOK.</p>
        <p className="mt-3 text-foreground-soft">
          Yönetim paneli yalnızca yöneticilere açıktır.
        </p>
        <Link
          href="/giris"
          className="font-display mt-6 border border-foreground px-5 py-2.5 text-[12px] tracking-[0.1em]"
        >
          GİRİŞ YAP
        </Link>
      </div>
    );
  }

  const counts: Record<TabKey, number> = {
    resources: resources.length,
    posts: posts.length,
    members: members.length,
    messages: messages.length,
  };

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-6 py-14">
      <Reveal>
        <p className="font-display text-[13px] tracking-[0.25em] text-muted">
          YÖNETİM PANELİ
        </p>
        <h1 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          İÇERİĞİ YÖNET.
        </h1>
      </Reveal>

      <Reveal delay={0.08} className="mt-8 flex flex-wrap gap-2 border-b border-border">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`font-display cursor-pointer border-b-2 px-1 pb-3 text-[12px] tracking-[0.08em] transition-colors ${
              tab === t.key
                ? "border-accent text-foreground"
                : "border-transparent text-muted hover:text-foreground"
            }`}
          >
            {t.label.toUpperCase()} ({counts[t.key]})
          </button>
        ))}
      </Reveal>

      <div className="mt-8">
        {tab === "resources" && <ResourcesTab />}
        {tab === "posts" && <PostsTab />}
        {tab === "members" && <MembersTab />}
        {tab === "messages" && <MessagesTab />}
      </div>
    </div>
  );
}
