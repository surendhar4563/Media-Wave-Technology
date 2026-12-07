import fs from "fs";
import path from "path";

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

export interface HeroSlide {
  src: string;
  alt: string;
  filename: string;
}

export interface OrderedHeroSlideData {
  id: string;
  slot: number;
  headline: string;
  supportingLine: string;
  description: string;
  quoteService: string;
  imageSrc: string | null;
  imageAlt: string;
}

const HERO_SLIDE_SPECS = [
  {
    id: "digital-experiences",
    slot: 1,
    expectedBaseName: "images-1",
    headline: "DIGITAL EXPERIENCES",
    supportingLine: "Built around your business goals.",
    description:
      "Websites, software, and mobile apps designed for your business needs.",
    quoteService: "Web Development",
    imageAlt: "Digital experiences across websites, software, and mobile apps",
  },
  {
    id: "web-that-works",
    slot: 2,
    expectedBaseName: "images-2",
    headline: "WEB THAT WORKS",
    supportingLine: "Clear design. Thoughtful development.",
    description:
      "Custom websites built to help your business create a stronger online presence.",
    quoteService: "Web Design",
    imageAlt: "Custom website design and development",
  },
  {
    id: "software-simplified",
    slot: 3,
    expectedBaseName: "images-3",
    headline: "SOFTWARE, SIMPLIFIED",
    supportingLine: "Make everyday work easier.",
    description:
      "Software solutions designed around the way your organization works.",
    quoteService: "Software Solutions",
    imageAlt: "Custom business software solutions",
  },
  {
    id: "commerce-connected",
    slot: 4,
    expectedBaseName: "images-4",
    headline: "COMMERCE, CONNECTED",
    supportingLine: "Create a smoother way to shop.",
    description:
      "E-commerce experiences designed for your products and customers.",
    quoteService: "E-Commerce",
    imageAlt: "Connected e-commerce shopping experiences",
  },
  {
    id: "grow-your-digital-reach",
    slot: 5,
    expectedBaseName: "images-5",
    headline: "GROW YOUR DIGITAL REACH",
    supportingLine: "Bring your brand closer to customers.",
    description:
      "Digital marketing services to help improve your online visibility.",
    quoteService: "Digital Marketing",
    imageAlt: "Digital marketing and brand reach",
  },
] as const;

/**
 * Resolves the 5 ordered hero slides from `public/images/hero`.
 * Prioritizes `images-1.*` through `images-5.*` with their actual extensions,
 * and falls back to any other image files present in `public/images/hero`
 * (or `null` if missing) so every slide pairs cleanly without broken images.
 */
export function getOrderedHeroSlides(): OrderedHeroSlideData[] {
  const heroDir = path.join(process.cwd(), "public", "images", "hero");
  const filesByBase = new Map<string, string>();
  const allImageFiles: string[] = [];

  try {
    if (fs.existsSync(heroDir)) {
      const entries = fs
        .readdirSync(heroDir, { withFileTypes: true })
        .filter((entry) => {
          if (!entry.isFile()) return false;
          const ext = path.extname(entry.name).toLowerCase();
          return IMAGE_EXTENSIONS.has(ext);
        })
        .map((entry) => entry.name)
        .sort((a, b) =>
          a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })
        );

      for (const name of entries) {
        allImageFiles.push(name);
        const base = path.basename(name, path.extname(name)).toLowerCase();
        if (!filesByBase.has(base)) {
          filesByBase.set(base, name);
        }
      }
    }
  } catch {
    // Gracefully handle unreadable directory
  }

  const usedFiles = new Set<string>();
  for (const spec of HERO_SLIDE_SPECS) {
    const exact = filesByBase.get(spec.expectedBaseName.toLowerCase());
    if (exact) usedFiles.add(exact);
  }
  const fallbackPool = allImageFiles.filter((name) => !usedFiles.has(name));
  let fallbackCursor = 0;

  return HERO_SLIDE_SPECS.map((spec) => {
    let chosenFile = filesByBase.get(spec.expectedBaseName.toLowerCase());
    if (!chosenFile && fallbackCursor < fallbackPool.length) {
      chosenFile = fallbackPool[fallbackCursor++];
    }

    return {
      id: spec.id,
      slot: spec.slot,
      headline: spec.headline,
      supportingLine: spec.supportingLine,
      description: spec.description,
      quoteService: spec.quoteService,
      imageSrc: chosenFile
        ? `/images/hero/${encodeURIComponent(chosenFile)}`
        : null,
      imageAlt: spec.imageAlt,
    };
  });
}

export function getHeroSlides(): HeroSlide[] {
  return getOrderedHeroSlides()
    .filter(
      (slide): slide is OrderedHeroSlideData & { imageSrc: string } =>
        slide.imageSrc !== null
    )
    .map((slide) => ({
      src: slide.imageSrc,
      alt: slide.imageAlt,
      filename: slide.id,
    }));
}

/**
 * Discovers service card images inside `public/images/services/` matching
 * the requested slugs (e.g. `web-design.*`, `web-development.*`).
 * Returns `null` for any missing image so a clean placeholder is rendered.
 */
export function getServiceCardImages(
  slugs: readonly string[]
): Record<string, string | null> {
  const servicesDir = path.join(process.cwd(), "public", "images", "services");
  const filesByBase = new Map<string, string>();

  try {
    if (fs.existsSync(servicesDir)) {
      const entries = fs.readdirSync(servicesDir, { withFileTypes: true });
      for (const entry of entries) {
        if (!entry.isFile()) continue;
        const ext = path.extname(entry.name).toLowerCase();
        if (!IMAGE_EXTENSIONS.has(ext)) continue;
        const base = path.basename(entry.name, path.extname(entry.name)).toLowerCase();
        if (!filesByBase.has(base)) {
          filesByBase.set(base, entry.name);
        }
      }
    }
  } catch {
    // Gracefully return null entries if directory is unreadable
  }

  const result: Record<string, string | null> = {};
  for (const slug of slugs) {
    const matched = filesByBase.get(slug.toLowerCase());
    result[slug] = matched ? `/images/services/${encodeURIComponent(matched)}` : null;
  }
  return result;
}

/**
 * Checks `public/image/logo/` (and `public/images/logo/`) for `images-1.*`
 * using its actual file extension, falling back to the existing light logo.
 */
export function getFooterLogoSrc(): string {
  const logoExts = new Set([...IMAGE_EXTENSIONS, ".svg"]);
  const candidates = [
    { dir: path.join(process.cwd(), "public", "image", "logo"), prefix: "/image/logo" },
    { dir: path.join(process.cwd(), "public", "images", "logo"), prefix: "/images/logo" },
  ];

  for (const { dir, prefix } of candidates) {
    try {
      if (!fs.existsSync(dir)) continue;
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      for (const entry of entries) {
        if (!entry.isFile()) continue;
        const ext = path.extname(entry.name).toLowerCase();
        if (!logoExts.has(ext)) continue;
        const base = path.basename(entry.name, path.extname(entry.name)).toLowerCase();
        if (base === "images-1") {
          return `${prefix}/${encodeURIComponent(entry.name)}`;
        }
      }
    } catch {
      // Fall through to next candidate or default light logo
    }
  }

  return "/images/logo/media-wave-logo-light.png";
}

/**
 * Discovers an image inside `public/images/about/` for the homepage Welcome
 * About section (`welcome.*`, `about.*`, or the first valid image file).
 */
export function getWelcomeAboutImage(): string | null {
  const dir = path.join(process.cwd(), "public", "images", "about");
  try {
    if (!fs.existsSync(dir)) return null;
    const entries = fs
      .readdirSync(dir, { withFileTypes: true })
      .filter((entry) => {
        if (!entry.isFile()) return false;
        const ext = path.extname(entry.name).toLowerCase();
        return IMAGE_EXTENSIONS.has(ext);
      })
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

    if (entries.length === 0) return null;

    const preferred = entries.find((name) => {
      const base = path.basename(name, path.extname(name)).toLowerCase();
      return base === "welcome" || base === "about";
    });

    const chosen = preferred ?? entries[0];
    return `/images/about/${encodeURIComponent(chosen)}`;
  } catch {
    return null;
  }
}

/**
 * Discovers verified client logo images inside `public/images/client/`,
 * `public/image/client/`, or `public/images/clients/`.
 */
export function getClientLogoImages(): { src: string; alt: string }[] {
  const candidates = [
    { dir: path.join(process.cwd(), "public", "images", "client"), prefix: "/images/client" },
    { dir: path.join(process.cwd(), "public", "image", "client"), prefix: "/image/client" },
    { dir: path.join(process.cwd(), "public", "images", "clients"), prefix: "/images/clients" },
  ];
  const logoExts = new Set([...IMAGE_EXTENSIONS, ".svg"]);

  for (const { dir, prefix } of candidates) {
    try {
      if (!fs.existsSync(dir)) continue;
      const entries = fs
        .readdirSync(dir, { withFileTypes: true })
        .filter((entry) => {
          if (!entry.isFile()) return false;
          const ext = path.extname(entry.name).toLowerCase();
          return logoExts.has(ext);
        })
        .map((entry) => entry.name)
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

      if (entries.length === 0) continue;

      return entries.map((name) => {
        const base = path.basename(name, path.extname(name));
        const cleaned = base
          .replace(/-(?:com-)?(?:logo|brandmark)$/i, "")
          .replace(/[-_]+/g, " ")
          .trim();
        return {
          src: `${prefix}/${encodeURIComponent(name)}`,
          alt: cleaned || "Client logo",
        };
      });
    } catch {
      // Try next candidate directory
    }
  }

  return [];
}

/**
 * Discovers an image inside `public/images/why-choose-us/` for the homepage
 * Why Choose Us section (`why-choose-us.*`, `feature.*`, or the first valid image file).
 */
export function getWhyChooseUsImage(): string | null {
  const dir = path.join(process.cwd(), "public", "images", "why-choose-us");
  try {
    if (!fs.existsSync(dir)) return null;
    const entries = fs
      .readdirSync(dir, { withFileTypes: true })
      .filter((entry) => {
        if (!entry.isFile()) return false;
        const ext = path.extname(entry.name).toLowerCase();
        return IMAGE_EXTENSIONS.has(ext);
      })
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

    if (entries.length === 0) return null;

    const preferred = entries.find((name) => {
      const base = path.basename(name, path.extname(name)).toLowerCase();
      return base === "why-choose-us" || base === "feature";
    });

    const chosen = preferred ?? entries[0];
    return `/images/why-choose-us/${encodeURIComponent(chosen)}`;
  } catch {
    return null;
  }
}

/**
 * Discovers a panoramic team/studio banner inside `public/images/about/`
 * prioritizing `team.*`, `banner.*`, `studio.*`, or `about.*`.
 */
export function getAboutBannerImage(): string | null {
  const dir = path.join(process.cwd(), "public", "images", "about");
  const preferredNames = new Set(["team", "banner", "studio", "about"]);
  try {
    if (!fs.existsSync(dir)) return null;
    const entries = fs
      .readdirSync(dir, { withFileTypes: true })
      .filter((entry) => {
        if (!entry.isFile()) return false;
        const ext = path.extname(entry.name).toLowerCase();
        return IMAGE_EXTENSIONS.has(ext);
      })
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

    if (entries.length === 0) return null;

    const preferred = entries.find((name) => {
      const base = path.basename(name, path.extname(name)).toLowerCase();
      return preferredNames.has(base);
    });

    const chosen = preferred ?? entries[0];
    return `/images/about/${encodeURIComponent(chosen)}`;
  } catch {
    return null;
  }
}

function getOrderedCareersImages(): string[] {
  const dir = path.join(process.cwd(), "public", "images", "careers");
  try {
    if (!fs.existsSync(dir)) return [];
    return fs
      .readdirSync(dir, { withFileTypes: true })
      .filter((entry) => {
        if (!entry.isFile()) return false;
        const ext = path.extname(entry.name).toLowerCase();
        return IMAGE_EXTENSIONS.has(ext);
      })
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  } catch {
    return [];
  }
}

function pickCareersImageByNames(
  entries: string[],
  preferredNames: Set<string>,
  fallbackIndex: number
): string | null {
  if (entries.length === 0) return null;
  const preferred = entries.find((name) => {
    const base = path.basename(name, path.extname(name)).toLowerCase();
    return preferredNames.has(base);
  });
  const chosen = preferred ?? entries[fallbackIndex];
  return chosen ? `/images/careers/${encodeURIComponent(chosen)}` : null;
}

/**
 * Discovers the studio hero photo inside `public/images/careers/`
 * prioritizing `studio.*` or `hero.*`, falling back to the first image.
 */
export function getCareersHeroImage(): string | null {
  const entries = getOrderedCareersImages();
  return pickCareersImageByNames(entries, new Set(["studio", "hero"]), 0);
}

/**
 * Discovers the secondary engineering story photo inside `public/images/careers/`
 * prioritizing `team.*`, `story.*`, or `engineering.*`, falling back to a
 * distinct second image when present.
 */
export function getCareersStoryImage(): string | null {
  const entries = getOrderedCareersImages();
  return pickCareersImageByNames(
    entries,
    new Set(["team", "story", "engineering"]),
    1
  );
}

/**
 * Discovers the Contact page hero backdrop inside `public/images/contact/`
 * prioritizing `hero.*` or `contact.*`, falling back to the first ordered
 * homepage hero slide image so the banner matches cleanly.
 */
export function getContactHeroImage(): string | null {
  const dir = path.join(process.cwd(), "public", "images", "contact");
  try {
    if (fs.existsSync(dir)) {
      const entries = fs
        .readdirSync(dir, { withFileTypes: true })
        .filter((entry) => {
          if (!entry.isFile()) return false;
          const ext = path.extname(entry.name).toLowerCase();
          return IMAGE_EXTENSIONS.has(ext);
        })
        .map((entry) => entry.name)
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

      if (entries.length > 0) {
        const preferred = entries.find((name) => {
          const base = path.basename(name, path.extname(name)).toLowerCase();
          return base === "hero" || base === "contact";
        });
        const chosen = preferred ?? entries[0];
        return `/images/contact/${encodeURIComponent(chosen)}`;
      }
    }
  } catch {
    // Fall through to hero slide fallback
  }

  const fallbackSlide = getOrderedHeroSlides().find((slide) =>
    Boolean(slide.imageSrc)
  );
  return fallbackSlide?.imageSrc ?? null;
}
