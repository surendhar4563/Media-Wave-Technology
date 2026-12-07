import type { Metadata } from "next";
import {
  Building2,
  ChevronDown,
  Code2,
  Lightbulb,
  Link2,
  Rocket,
  Search,
  Server,
  Workflow,
  Wrench,
} from "lucide-react";
import { servicePagesContent } from "@/content/servicePages";
import { Reveal } from "@/components/Reveal";
import { ServicePageBanner } from "@/components/services/ServicePageBanner";
import { ServiceClientsStrip } from "@/components/services/ServiceClientsStrip";

const content = servicePagesContent.softwareSolutions;

const LIFECYCLE_ICONS = {
  lightbulb: Lightbulb,
  dns: Server,
  code: Code2,
  search: Search,
  wrench: Wrench,
} as const;

const AUDIENCE_ICONS = {
  building: Building2,
  rocket: Rocket,
  workflow: Workflow,
  link: Link2,
} as const;

const LIFECYCLE_ITEMS = [...content.lifecycleCards, content.maintainCard];

const PROCESS_CARD_THEMES = [
  {
    badge: "bg-mw-navy-deep",
    icon: "text-mw-navy-deep",
    title: "text-mw-navy",
    chevron: "text-mw-navy/25",
  },
  {
    badge: "bg-mw-navy",
    icon: "text-mw-navy",
    title: "text-mw-navy",
    chevron: "text-mw-navy/25",
  },
  {
    badge: "bg-mw-blue",
    icon: "text-mw-blue",
    title: "text-mw-blue",
    chevron: "text-mw-blue/30",
  },
  {
    badge: "bg-mw-blue-mid",
    icon: "text-mw-blue-mid",
    title: "text-mw-blue-mid",
    chevron: "text-mw-blue-mid/35",
  },
  {
    badge: "bg-mw-cyan",
    icon: "text-mw-cyan",
    title: "text-mw-blue",
    chevron: "text-mw-cyan/45",
  },
] as const;

export const metadata: Metadata = {
  title: content.title,
  description: content.metaDescription,
};

export default function SoftwareSolutionsPage() {

  return (
    <div className="bg-mw-white">
      <ServicePageBanner title={content.title} />

      {/* Transformative Custom Software Solutions Split */}
      <section className="w-full px-4 sm:px-6 md:px-10 lg:px-[10vw] py-12 sm:py-14 md:py-20">
        <div className="w-full grid grid-cols-1 lg:grid-cols-[minmax(0,45fr)_minmax(0,35fr)] gap-10 lg:gap-12 items-start">
          <div className="min-w-0 flex flex-col gap-5">
            <Reveal>
              <h2 className="mw-h2 text-mw-navy text-balance">
                {content.intro.headingPrefix}{" "}
                <span className="border-b-4 border-mw-cyan pb-1">
                  {content.intro.headingHighlight}
                </span>
              </h2>
            </Reveal>
            <Reveal delayMs={70}>
              <p className="mw-paragraph font-medium text-mw-muted text-pretty max-w-3xl">
                {content.intro.description}
              </p>
            </Reveal>

            {/* Technologies & Capabilities */}
            <div className="pt-6 mt-2 border-t border-mw-border/70 flex flex-col gap-4">
              <Reveal>
                <h3 className="mw-h3 font-bold text-mw-navy text-left">
                  {content.capabilitiesHeading}
                </h3>
              </Reveal>
              <ul
                aria-label={content.capabilitiesHeading}
                className="divide-y divide-mw-border/70"
              >
                {content.capabilities.map((item, index) => {
                  const [rawTitle, rawDescription] = item.split(": ");
                  const hasDescription = Boolean(rawDescription);

                  return (
                    <Reveal
                      as="li"
                      key={item}
                      delayMs={index * 55}
                      className="py-3 first:pt-0 last:pb-0 flex items-start gap-3"
                    >
                      <span
                        className="w-2 h-2 rounded-full bg-mw-cyan mt-2.5 shrink-0"
                        aria-hidden="true"
                      />
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span className="mw-h4 text-mw-navy">
                          {hasDescription ? rawTitle : item}
                        </span>
                        {hasDescription ? (
                          <span className="mw-paragraph text-mw-muted">
                            {rawDescription}
                          </span>
                        ) : null}
                      </div>
                    </Reveal>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="min-w-0">
            <ol
              aria-label="Software development lifecycle"
              className="pl-3 sm:pl-4 flex flex-col gap-6"
            >
              {LIFECYCLE_ITEMS.map((item, index) => {
                const Icon = LIFECYCLE_ICONS[item.icon];
                const theme =
                  PROCESS_CARD_THEMES[index % PROCESS_CARD_THEMES.length];
                const stepNumber = String(index + 1).padStart(2, "0");

                return (
                  <li key={item.id}>
                    <Reveal delayMs={index * 75}>
                      <div className="relative bg-mw-white border border-mw-border/80 rounded-2xl shadow-[0_10px_24px_rgba(20,26,56,0.08)] transition-shadow duration-200 hover:shadow-[0_14px_30px_rgba(0,116,183,0.14)]">
                        {/* Left overlapping numbered ribbon badge */}
                        <div
                          aria-hidden="true"
                          className={`absolute -left-3 sm:-left-3.5 top-3.5 -bottom-2 w-12 sm:w-14 rounded-t-full rounded-b-xl flex items-start justify-center pt-2 shadow-[3px_5px_12px_rgba(20,26,56,0.16)] ${theme.badge}`}
                        >
                          <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white shadow-sm flex items-center justify-center font-display font-bold text-xs sm:text-sm text-mw-navy tabular-nums">
                            {stepNumber}
                          </span>
                        </div>

                        {/* Middle content + right icon & downward chevron */}
                        <div className="pl-[48px] pr-3.5 py-4 sm:pl-[62px] sm:pr-5 sm:py-5 flex items-center justify-between gap-3 sm:gap-4">
                          <div className="flex-1 min-w-0 flex flex-col gap-1">
                            <h3
                              className={`mw-h4 font-bold uppercase tracking-wide ${theme.title}`}
                            >
                              <span className="sr-only">Step {stepNumber}: </span>
                              {item.title}
                            </h3>
                            <p className="mw-caption sm:text-[15px] text-mw-muted text-pretty">
                              {item.description}
                            </p>
                          </div>

                          <div
                            className="hidden min-[400px]:flex shrink-0 flex-col items-center justify-center gap-1.5 pl-3 sm:pl-4 border-l border-mw-border/60 w-12 sm:w-14"
                            aria-hidden="true"
                          >
                            <Icon
                              className={`w-5 h-5 sm:w-6 sm:h-6 stroke-[1.75] ${theme.icon}`}
                            />
                            <div className={`flex flex-col items-center ${theme.chevron}`}>
                              <ChevronDown className="w-4 h-4 stroke-[2]" />
                              <ChevronDown className="w-4 h-4 stroke-[2] -mt-2.5 opacity-55" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="bg-mw-surface/50 border-y border-mw-border/70 py-12 sm:py-14 md:py-20 mb-12 sm:mb-14 md:mb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-10 md:mb-12 flex flex-col gap-3">
            <h2 className="mw-h2 text-mw-navy">
              {content.whoItsFor.heading}
            </h2>
            <p className="mw-paragraph text-center text-mw-muted text-pretty">
              {content.whoItsFor.intro}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {content.whoItsFor.audiences.map((card, index) => {
              const Icon = AUDIENCE_ICONS[card.icon];
              return (
                <Reveal
                  key={card.id}
                  delayMs={(index % 2) * 80}
                  className="h-full"
                >
                  <article className="h-full bg-mw-white border border-mw-border rounded-xl p-5 sm:p-8 shadow-[0_4px_16px_rgba(20,26,56,0.04)] flex flex-col gap-4 transition-colors duration-150 hover:border-mw-cyan/60">
                    <div className="w-11 h-11 rounded-lg bg-mw-cyan-tint border border-mw-cyan/25 flex items-center justify-center text-mw-blue shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="mw-h3 font-bold text-mw-navy">
                        {card.title}
                      </h3>
                      <p className="mw-paragraph text-mw-muted text-pretty">
                        {card.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <ServiceClientsStrip />
    </div>
  );
}
