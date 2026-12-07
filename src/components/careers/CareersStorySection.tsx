import {
  Building2,
  Clock,
  Code2,
  MessageSquare,
} from "lucide-react";
import type { EngineeringStoryCard } from "@/content/careers";
import { Reveal } from "@/components/Reveal";

export interface CareersStorySectionProps {
  headline: string;
  cards: readonly EngineeringStoryCard[];
}

const STORY_ICONS: Record<EngineeringStoryCard["icon"], typeof MessageSquare> = {
  forum: MessageSquare,
  schedule: Clock,
  code: Code2,
  landmark: Building2,
};

export function CareersStorySection({
  headline,
  cards,
}: CareersStorySectionProps) {
  return (
    <section
      id="engineering-story"
      aria-labelledby="careers-story-heading"
      className="scroll-mt-[12vh] border-b border-mw-border bg-mw-surface"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16 md:py-24 flex flex-col items-center gap-10 sm:gap-12 md:gap-16">
        <Reveal className="w-full max-w-3xl text-center">
          <h2
            id="careers-story-heading"
            className="mw-h2 text-mw-navy text-balance"
          >
            {headline}
          </h2>
          <span
            aria-hidden="true"
            className="block mx-auto mt-4 h-[3px] w-14 rounded-full bg-mw-cyan"
          />
        </Reveal>

        <ol className="w-full max-w-3xl mx-auto flex flex-col">
          {cards.map((card, index) => {
            const Icon = STORY_ICONS[card.icon];
            const numberLabel = String(index + 1).padStart(2, "0");
            const isBlueAccent = index % 2 === 1;
            const hasNext = index < cards.length - 1;

            return (
              <li key={card.id} className="flex flex-col">
                <Reveal delayMs={index * 60}>
                  <div className="flex flex-col sm:flex-row items-center sm:items-center gap-5 sm:gap-8 py-2 sm:py-3">
                    <div
                      aria-hidden="true"
                      className={`relative flex h-24 w-24 sm:h-[104px] sm:w-[104px] shrink-0 items-center justify-center rounded-full p-[6px] bg-mw-white border-2 shadow-[0_10px_24px_-14px_rgba(34,42,85,0.2)] ${
                        isBlueAccent ? "border-mw-blue/40" : "border-mw-cyan/50"
                      }`}
                    >
                      <div
                        className={`flex h-full w-full items-center justify-center rounded-full border-[3px] bg-mw-white ${
                          isBlueAccent ? "border-mw-blue" : "border-mw-cyan"
                        }`}
                      >
                        <span className="font-body text-2xl sm:text-[26px] font-bold tracking-tight text-mw-navy tabular-nums">
                          {numberLabel}
                        </span>
                      </div>
                    </div>

                    <div className="flex-1 min-w-0 w-full max-w-md sm:max-w-none flex flex-col items-center sm:items-start gap-2.5 text-center sm:text-left">
                      <div
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-md ${
                          isBlueAccent
                            ? "bg-mw-cyan-tint text-mw-blue"
                            : "bg-mw-white border border-mw-border text-mw-cyan"
                        }`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="mw-h3 font-bold text-mw-navy">
                        <span className="sr-only">{numberLabel}. </span>
                        {card.title}
                      </h3>
                      <p className="mw-paragraph text-center sm:text-left text-mw-muted text-pretty">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </Reveal>

                {hasNext ? (
                  <div
                    aria-hidden="true"
                    className={`mx-auto sm:mx-0 sm:ml-[51px] my-1.5 h-8 sm:h-9 w-[2px] rounded-full ${
                      isBlueAccent
                        ? "bg-gradient-to-b from-mw-blue/45 to-mw-cyan/30"
                        : "bg-gradient-to-b from-mw-cyan/50 to-mw-blue/30"
                    }`}
                  />
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
