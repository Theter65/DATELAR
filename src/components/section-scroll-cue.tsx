import { ArrowDown } from "lucide-react";

interface SectionScrollCueProps {
  href: string;
  label?: string;
}

export function SectionScrollCue({ href, label = "DESPLAZAR" }: SectionScrollCueProps) {
  return (
    <div className="relative z-10 flex justify-center pt-4 sm:pt-6">
      <a
        href={href}
        className="inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.22em] text-neutral-900 dark:text-neutral-100 bg-white/90 dark:bg-neutral-900/90 border border-neutral-300/80 dark:border-white/20 px-4 py-2 rounded-full shadow-sm backdrop-blur-sm hover:border-neutral-900 dark:hover:border-white uppercase transition"
      >
        <span>{label}</span>
        <ArrowDown className="h-3 w-3 animate-bounce" />
      </a>
    </div>
  );
}
