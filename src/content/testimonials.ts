export interface TestimonialEntry {
  id: string;
  name: string;
  quote: string;
}

export const testimonialsContent = {
  ariaLabel: "Testimonials",
  items: [
    {
      id: "member-1",
      name: "Member Name 01",
      quote:
        "Replace this placeholder with testimonial 01 in src/content/testimonials.ts.",
    },
    {
      id: "member-2",
      name: "Member Name 02",
      quote:
        "Replace this placeholder with testimonial 02 in src/content/testimonials.ts.",
    },
    {
      id: "member-3",
      name: "Member Name 03",
      quote:
        "Replace this placeholder with testimonial 03 in src/content/testimonials.ts.",
    },
    {
      id: "member-4",
      name: "Member Name 04",
      quote:
        "Replace this placeholder with testimonial 04 in src/content/testimonials.ts.",
    },
    {
      id: "member-5",
      name: "Member Name 05",
      quote:
        "Replace this placeholder with testimonial 05 in src/content/testimonials.ts.",
    },
    {
      id: "member-6",
      name: "Member Name 06",
      quote:
        "Replace this placeholder with testimonial 06 in src/content/testimonials.ts.",
    },
  ] satisfies TestimonialEntry[],
};
