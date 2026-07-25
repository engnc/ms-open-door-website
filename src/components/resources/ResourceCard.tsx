import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import type { Resource } from "@/lib/types";
import { timeAgo } from "@/lib/format";

export default function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <Link
      href={`/kaynaklar/${resource.id}`}
      className="group flex h-full flex-col border border-border bg-surface transition-colors hover:border-border-strong"
    >
      <div className="aspect-[16/10] w-full overflow-hidden border-b border-border bg-[#0f0d0a]">
        {resource.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={resource.image}
            alt={resource.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="font-display text-[11px] tracking-[0.2em] text-[#d8cdb4]/60">
              MS OPEN DOORS
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <span className="font-display w-fit border border-border px-2 py-1 text-[11px] tracking-[0.1em] text-muted">
          {resource.tag.toUpperCase()}
        </span>
        <h3 className="font-display text-[17px] leading-snug tracking-tight">
          {resource.title}
        </h3>
        <p className="line-clamp-3 text-[14px] leading-relaxed text-foreground-soft">
          {resource.excerpt}
        </p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-[12px] text-muted">
            {timeAgo(resource.createdAt)}
          </span>
          <span className="flex items-center gap-1 text-[12px] text-accent">
            Oku <ArrowRight size={12} />
          </span>
        </div>
      </div>
    </Link>
  );
}
