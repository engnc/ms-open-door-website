"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import Reveal from "@/components/Reveal";
import PostComposer from "@/components/community/PostComposer";
import PostCard from "@/components/community/PostCard";

export default function Community() {
  const { posts, currentMember, members } = useStore();
  const activeMembers = members.filter((m) => m.status === "active");

  return (
    <div className="mx-auto w-full max-w-3xl flex-1 px-6 py-14">
      <Reveal>
        <p className="font-display text-[13px] tracking-[0.25em] text-muted">
          TOPLULUK
        </p>
        <h1 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          BİRLİKTE PAYLAŞIYORUZ.
        </h1>
        <p className="mt-3 max-w-lg text-foreground-soft">
          Deneyimlerinizi anlatın, sorular sorun, birbirinize destek olun.
          {" "}
          {activeMembers.length} üye burada.
        </p>
      </Reveal>

      <div className="mt-8">
        {currentMember ? (
          <Reveal>
            <PostComposer />
          </Reveal>
        ) : (
          <Reveal>
            <div className="flex flex-col items-start gap-3 border border-dashed border-border p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[15px] text-foreground-soft">
                Paylaşım yapmak, beğenmek ve yorum bırakmak için üye olun.
              </p>
              <div className="flex gap-3">
                <Link
                  href="/giris"
                  className="font-display border border-border px-4 py-2 text-[12px] tracking-[0.1em]"
                >
                  GİRİŞ
                </Link>
                <Link
                  href="/uye-ol"
                  className="font-display border border-foreground bg-foreground px-4 py-2 text-[12px] tracking-[0.1em] text-background"
                >
                  ÜYE OL
                </Link>
              </div>
            </div>
          </Reveal>
        )}
      </div>

      <div className="mt-10 space-y-6">
        {posts.length === 0 && (
          <p className="text-center text-muted">Henüz gönderi yok.</p>
        )}
        {posts.map((post, i) => (
          <Reveal key={post.id} delay={Math.min(i * 0.04, 0.2)}>
            <PostCard post={post} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
