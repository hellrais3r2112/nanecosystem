import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { href: "/#products", label: "Προϊόντα" },
  { href: "/#approach", label: "Προσέγγιση" },
  { href: "/#contact", label: "Επικοινωνία" },
];

export default function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#07111f]/88 text-white backdrop-blur-xl">
      <div className="nan-container flex h-[76px] items-center justify-between">
        <Link href="/" className="group flex items-center gap-3">
          <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-cyan-300/20 bg-white/5">
            <Image
              src="/logo-icon.png"
              alt="Nan Ecosystem"
              width={40}
              height={40}
              className="h-7 w-7 object-contain"
              priority
            />
          </span>

          <span>
            <span className="block text-sm font-bold tracking-[0.04em]">
              NAN
            </span>
            <span className="block text-[10px] font-semibold tracking-[0.24em] text-slate-400">
              ECOSYSTEM
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex"
          aria-label="Κύρια πλοήγηση"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-[#67ddff]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/#contact"
          className="rounded-full border border-[#00c2ff]/35 bg-[#00c2ff]/10 px-5 py-2.5 text-sm font-bold text-[#67ddff] transition hover:border-[#00c2ff]/70 hover:bg-[#00c2ff]/20"
        >
          Μίλησέ μας
        </Link>
      </div>
    </header>
  );
}
