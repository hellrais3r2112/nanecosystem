import Image from "next/image";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/8 bg-[#07111f] py-8 text-slate-400">
      <div className="nan-container flex flex-col gap-5 text-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#00c2ff]/20 bg-[#00c2ff]/8">
            <Image
              src="/logo-icon.png"
              alt="Nan Ecosystem"
              width={32}
              height={32}
              className="h-5 w-5 object-contain"
            />
          </span>

          <p>© {new Date().getFullYear()} Nan Ecosystem. All rights reserved.</p>
        </div>

        <div className="flex gap-6">
          <Link href="/privacy" className="transition hover:text-[#67ddff]">
            Privacy
          </Link>

          <Link href="/terms" className="transition hover:text-[#67ddff]">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
