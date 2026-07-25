"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ChatCircle, Trash } from "@phosphor-icons/react";
import { useStore } from "@/lib/store";
import { timeAgo } from "@/lib/format";
import type { Post } from "@/lib/types";
import Avatar from "@/components/Avatar";

export default function PostCard({ post }: { post: Post }) {
  const { getMember, currentMember, isAdmin, toggleLike, addComment, deletePost } =
    useStore();
  const [showComments, setShowComments] = useState(false);
  const [draft, setDraft] = useState("");

  const author = getMember(post.authorId);
  if (!author) return null;

  const liked = currentMember ? post.likes.includes(currentMember.id) : false;

  function handleComment(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.trim()) return;
    addComment(post.id, draft);
    setDraft("");
  }

  return (
    <article className="border border-border bg-surface p-5">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <Avatar member={author} size={40} />
          <div>
            <p className="font-display text-[14px]">{author.name}</p>
            <p className="text-[12px] text-muted">{timeAgo(post.createdAt)}</p>
          </div>
        </div>
        {isAdmin && (
          <button
            onClick={() => deletePost(post.id)}
            className="cursor-pointer text-muted transition-colors hover:text-accent"
            aria-label="Gönderiyi sil"
            title="Gönderiyi sil (yönetici)"
          >
            <Trash size={17} />
          </button>
        )}
      </div>

      <p className="mt-4 whitespace-pre-wrap leading-relaxed text-foreground">
        {post.content}
      </p>

      {post.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={post.image}
          alt="Gönderi görseli"
          className="mt-4 max-h-96 w-full border border-border object-cover"
        />
      )}

      <div className="mt-4 flex items-center gap-6 border-t border-border pt-3">
        <button
          onClick={() => (currentMember ? toggleLike(post.id) : undefined)}
          className="flex cursor-pointer items-center gap-2 text-[13px] text-muted transition-colors hover:text-accent disabled:cursor-not-allowed"
          disabled={!currentMember}
          title={currentMember ? undefined : "Beğenmek için giriş yapın"}
        >
          <Heart
            size={18}
            weight={liked ? "fill" : "regular"}
            className={liked ? "text-accent" : ""}
          />
          {post.likes.length}
        </button>
        <button
          onClick={() => setShowComments((v) => !v)}
          className="flex cursor-pointer items-center gap-2 text-[13px] text-muted transition-colors hover:text-accent"
        >
          <ChatCircle size={18} />
          {post.comments.length}
        </button>
      </div>

      <AnimatePresence>
        {showComments && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="mt-4 space-y-3 border-t border-border pt-4">
              {post.comments.map((c) => {
                const commentAuthor = getMember(c.authorId);
                if (!commentAuthor) return null;
                return (
                  <div key={c.id} className="flex items-start gap-3">
                    <Avatar member={commentAuthor} size={28} />
                    <div className="flex-1 bg-background px-3 py-2 text-[13px]">
                      <span className="font-display mr-2">
                        {commentAuthor.name}
                      </span>
                      <span className="text-foreground-soft">{c.content}</span>
                    </div>
                  </div>
                );
              })}

              {currentMember ? (
                <form onSubmit={handleComment} className="flex items-center gap-3">
                  <Avatar member={currentMember} size={28} />
                  <input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Bir yorum yaz..."
                    className="flex-1 border border-border bg-background px-3 py-2 text-[13px] placeholder:text-muted focus:outline-none focus:border-accent"
                  />
                  <button
                    type="submit"
                    disabled={!draft.trim()}
                    className="font-display shrink-0 cursor-pointer border border-foreground px-3 py-2 text-[11px] tracking-[0.08em] transition-colors hover:bg-foreground hover:text-background disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-foreground"
                  >
                    GÖNDER
                  </button>
                </form>
              ) : (
                <p className="text-[13px] text-muted">
                  Yorum yapmak için{" "}
                  <Link href="/giris" className="text-accent underline">
                    giriş yapın
                  </Link>
                  .
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
