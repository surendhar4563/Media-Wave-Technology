import { ImageIcon } from "lucide-react";

export interface ServiceMediaSlotProps {
  imageSrc: string | null | undefined;
  alt: string;
  slug: string;
  placeholderLabel: string;
  aspectClass?: string;
  fitMode?: "cover" | "contain";
  className?: string;
}

export function ServiceMediaSlot({
  imageSrc,
  alt,
  slug,
  placeholderLabel,
  aspectClass = "aspect-[4/3]",
  fitMode = "cover",
  className = "",
}: ServiceMediaSlotProps) {
  if (imageSrc) {
    return (
      <div
        className={`w-full overflow-hidden rounded-lg border border-mw-border bg-mw-surface ${aspectClass} ${className}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageSrc}
          alt={alt}
          className={`h-full w-full ${
            fitMode === "contain"
              ? "object-contain p-3 bg-mw-white"
              : "object-cover object-center"
          }`}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`w-full overflow-hidden rounded-lg border border-mw-border bg-mw-surface-alt mw-grid-light flex flex-col items-center justify-center p-6 text-center ${aspectClass} ${className}`}
    >
      <div className="w-12 h-12 rounded-md border border-mw-border bg-mw-white flex items-center justify-center text-mw-cyan mb-3">
        <ImageIcon className="w-5 h-5" aria-hidden="true" />
      </div>
      <p className="font-body text-xs font-semibold uppercase tracking-[0.12em] text-mw-navy">
        {placeholderLabel}
      </p>
      <p className="mt-1 font-body text-xs text-mw-subtle">
        public/images/services/{slug}
      </p>
    </div>
  );
}
