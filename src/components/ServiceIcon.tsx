import {
  Palette,
  Code2,
  Server,
  Smartphone,
  ShoppingBag,
  Megaphone,
} from "lucide-react";
import type { ServiceIconKey } from "@/content/services";

interface ServiceIconProps {
  icon: ServiceIconKey;
  className?: string;
}

export function ServiceIcon({ icon, className = "w-5 h-5" }: ServiceIconProps) {
  switch (icon) {
    case "palette":
      return <Palette className={className} aria-hidden="true" />;
    case "code":
      return <Code2 className={className} aria-hidden="true" />;
    case "dns":
      return <Server className={className} aria-hidden="true" />;
    case "smartphone":
      return <Smartphone className={className} aria-hidden="true" />;
    case "shopping_bag":
      return <ShoppingBag className={className} aria-hidden="true" />;
    case "campaign":
      return <Megaphone className={className} aria-hidden="true" />;
  }
}
