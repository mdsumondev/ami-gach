import { type ReactNode, type ButtonHTMLAttributes, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Button({ className, ...p }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button {...p} className={cn("inline-flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-forest-deep disabled:opacity-50", className)} />;
}
export function ButtonOutline({ className, ...p }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button {...p} className={cn("inline-flex items-center justify-center gap-2 rounded-full border border-forest/30 bg-white px-5 py-2.5 text-sm font-semibold text-forest transition hover:bg-forest-mint disabled:opacity-50", className)} />;
}
export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("rounded-3xl border border-forest/10 bg-white p-5 shadow-sm", className)}>{children}</div>;
}
export function Badge({ className, children }: { className?: string; children: ReactNode }) {
  return <span className={cn("inline-flex items-center rounded-full bg-forest-mint px-2.5 py-0.5 text-xs font-semibold text-forest", className)}>{children}</span>;
}
export function Input({ className, ...p }: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...p} className={cn("w-full rounded-xl border border-forest/20 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/15", className)} />;
}
export function Label({ children }: { children: ReactNode }) {
  return <label className="mb-1.5 block text-sm font-semibold text-ink">{children}</label>;
}
export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-3xl border border-dashed border-forest/25 bg-white/60 p-10 text-center">
      <p className="text-base font-semibold text-forest">{title}</p>
      <p className="mt-1 text-sm text-muted">{text}</p>
    </div>
  );
}
