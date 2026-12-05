import Link from "next/link";
export function LeafMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-label="Ami Gach logo" role="img">
      <circle cx="24" cy="24" r="22" fill="#174B35" />
      <path d="M24 34 V20" stroke="#EAF4EC" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M24 22 C24 14 18 10 10 10 C10 18 16 22 24 22 Z" fill="#4F9B61" />
      <path d="M24 20 C24 12 30 8 38 8 C38 16 32 20 24 20 Z" fill="#EAF4EC" />
      <path d="M24 34 C20 34 17 36 15 38 H33 C31 36 28 34 24 34 Z" fill="#8A6848" />
    </svg>
  );
}
export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <LeafMark />
      <span className="leading-none">
        <span className="block text-lg font-bold text-forest">আমি গাছ</span>
        <span className="block text-[11px] font-semibold tracking-[0.18em] text-muted">AMI GACH</span>
      </span>
    </Link>
  );
}
