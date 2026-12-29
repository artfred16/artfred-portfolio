import { useId } from "react";
import { SHORT_NAME, SITE_NAME } from "@/lib/site";

/** The "A_" mark (assets/brand/icon-small.svg): a bold A and a yellow cursor on the brand gradient. */
export function LogoMark({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0ea5e9" />
          <stop offset=".55" stopColor="#6d5df6" />
          <stop offset="1" stopColor="#c0398f" />
        </linearGradient>
      </defs>
      <rect width="16" height="16" rx="3.5" fill={`url(#${id})`} />
      <path
        d="M2.1 13 L6.1 3.2 L10.1 13 M3.6 9.7 H8.6"
        stroke="#fff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Blinks like a terminal cursor, unless the visitor asked for less motion. */}
      <rect x="12.1" y="11.1" width="2.7" height="2.1" rx="0.7" fill="#ffcf3f" className="motion-safe:animate-cursor" />
    </svg>
  );
}

/** The mark, then the name: short in the header, full in the footer. */
export default function Logo({ compact = false, full = false }: { compact?: boolean; full?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark
        className={`shrink-0 rounded-[22%] shadow-[0_6px_18px_-6px_rgba(109,93,246,0.8)] transition-all duration-300 ${
          compact ? "w-8 h-8" : "w-9 h-9"
        }`}
      />
      <span className="font-semibold text-lg tracking-tight text-slate-100">{full ? SITE_NAME : SHORT_NAME}</span>
    </span>
  );
}
