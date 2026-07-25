"use client";

import { Trash } from "@phosphor-icons/react";
import { useStore } from "@/lib/store";
import { timeAgo } from "@/lib/format";
import Avatar from "@/components/Avatar";

export default function PostsTab() {
  const { posts, getMember, deletePost } = useStore();

  if (posts.length === 0) {
    return <p className="text-muted">Henüz gönderi yok.</p>;
  }

  return (
    <div className="divide-y divide-border border border-border bg-surface">
      {posts.map((post) => {
        const author = getMember(post.authorId);
        if (!author) return null;
        return (
          <div key={post.id} className="flex items-start gap-4 p-5">
            <Avatar member={author} size={34} />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-display text-[13px]">{author.name}</span>
                  <span className="ml-2 text-[12px] text-muted">
                    {timeAgo(post.createdAt)}
                  </span>
                </div>
                <button
                  onClick={() => {
                    if (confirm("Bu gönderiyi silmek istediğinize emin misiniz?")) {
                      deletePost(post.id);
                    }
                  }}
                  className="flex cursor-pointer items-center gap-1.5 text-[12px] text-muted hover:text-accent"
                >
                  <Trash size={15} /> Sil
                </button>
              </div>
              <p className="mt-2 line-clamp-2 text-[14px] text-foreground-soft">
                {post.content}
              </p>
              <p className="mt-2 text-[12px] text-muted">
                {post.likes.length} beğeni · {post.comments.length} yorum
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
