import Link from "next/link";
import Logo from "./Logo";

const LINKS = [
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/topluluk", label: "Topluluk" },
  { href: "/kaynaklar", label: "Kaynaklar" },
  { href: "/iletisim", label: "İletişim" },
];

export default function Footer() {
  return (
    <footer className="hairline mt-24 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-14 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <Logo />
          <p className="font-display mt-5 text-[13px] leading-relaxed tracking-wide text-foreground-soft">
            AÇIK KAPILAR. AÇIK ZİHİNLER. AÇIK YARINLAR.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-12 gap-y-4">
          <div className="flex flex-col gap-3">
            <span className="font-display text-[12px] tracking-[0.15em] text-muted">
              KEŞFET
            </span>
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-[15px] text-foreground-soft hover:text-accent"
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-display text-[12px] tracking-[0.15em] text-muted">
              İLETİŞİM
            </span>
            <a
              href="mailto:info@msopendoors.com"
              className="text-[15px] text-foreground-soft hover:text-accent"
            >
              info@msopendoors.com
            </a>
          </div>
        </div>
      </div>

      <div className="hairline mx-6 flex flex-col items-center justify-between gap-2 py-6 text-[12px] tracking-wide text-muted md:mx-auto md:max-w-6xl md:flex-row">
        <span className="font-display">
          © {new Date().getFullYear()} MS OPEN DOORS
        </span>
        <span className="font-display">YOU WON&apos;T BE ALONE.</span>
      </div>
    </footer>
  );
}
