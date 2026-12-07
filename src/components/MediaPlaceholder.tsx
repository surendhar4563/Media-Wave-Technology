import {
  Image as ImageIcon,
  Globe,
  MonitorSmartphone,
  Users,
  User,
  Handshake,
  MapPin,
} from "lucide-react";
import type { MediaSlotContent } from "@/content/site";

interface MediaPlaceholderProps {
  slot: MediaSlotContent;
  variant?: "light" | "dark";
  className?: string;
}

function SlotIcon({
  icon,
  variant,
}: {
  icon: MediaSlotContent["icon"];
  variant: "light" | "dark";
}) {
  const props = {
    className:
      variant === "dark"
        ? "w-7 h-7 text-mw-cyan-light"
        : "w-7 h-7 text-mw-blue",
    "aria-hidden": true as const,
  };
  switch (icon) {
    case "web":
      return <Globe {...props} />;
    case "devices":
      return <MonitorSmartphone {...props} />;
    case "groups":
      return <Users {...props} />;
    case "person":
      return <User {...props} />;
    case "diversity":
      return <Handshake {...props} />;
    case "map":
      return <MapPin {...props} />;
    case "image":
    default:
      return <ImageIcon {...props} />;
  }
}

export function MediaPlaceholder({
  slot,
  variant = "light",
  className = "",
}: MediaPlaceholderProps) {
  if (slot.src) {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-lg border ${
          variant === "dark"
            ? "border-white/15 bg-mw-navy-deep"
            : "border-mw-border bg-mw-surface"
        } ${slot.aspectClass} ${className}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={slot.src}
          alt={slot.alt}
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
    );
  }

  if (variant === "dark") {
    return (
      <div
        role="img"
        aria-label={slot.alt}
        className={`relative overflow-hidden w-full ${slot.aspectClass} rounded-lg bg-gradient-to-br from-mw-navy via-mw-navy-deep to-[#0D1633] border border-white/15 mw-grid-dark flex flex-col justify-between p-gutter-lg ${className}`}
      >
        <div
          className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-mw-cyan/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative flex items-center justify-between">
          <div className="w-11 h-11 rounded-DEFAULT bg-white/10 border border-white/15 flex items-center justify-center">
            <SlotIcon icon={slot.icon} variant="dark" />
          </div>
          <span className="font-body text-label-sm uppercase tracking-widest text-mw-cyan-light/85">
            Replaceable Slot
          </span>
        </div>
        <div className="relative flex flex-col gap-1 pt-8">
          <span className="font-body text-label-sm text-white uppercase">
            {slot.placeholderLabel}
          </span>
          <p className="font-body text-body-sm text-white/75 text-pretty max-w-sm">
            {slot.placeholderHint}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={slot.alt}
      className={`w-full ${slot.aspectClass} rounded-lg bg-mw-surface border border-mw-border mw-grid-light flex flex-col items-center justify-center gap-gutter-sm p-gutter-xl text-center ${className}`}
    >
      <div className="w-14 h-14 rounded-md bg-mw-white border border-mw-border shadow-sm flex items-center justify-center">
        <SlotIcon icon={slot.icon} variant="light" />
      </div>
      <span className="font-body text-label-sm text-mw-navy uppercase">
        {slot.placeholderLabel}
      </span>
      <p className="font-body text-body-sm text-mw-muted max-w-md text-pretty">
        {slot.placeholderHint}
      </p>
    </div>
  );
}
