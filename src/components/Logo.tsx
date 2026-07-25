import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`group flex items-center gap-3 font-display ${className}`}
      aria-label="MS Open Doors, ana sayfa"
    >
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center border border-foreground text-[13px] font-bold tracking-tight transition-colors group-hover:bg-foreground group-hover:text-background">
        MS
        <span className="absolute inset-x-2 bottom-1 h-px bg-current opacity-60" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[13px] font-medium tracking-[0.2em]">OPEN</span>
        <span className="text-[13px] font-medium tracking-[0.2em]">DOORS</span>
      </span>
    </Link>
  );
}
