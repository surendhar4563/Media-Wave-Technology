import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPublishedCareerRoleBySlug } from "@/lib/server/careers";
import { CareerApplicationForm } from "@/components/careers/CareerApplicationForm";
import { Reveal } from "@/components/Reveal";

export const dynamic = "force-dynamic";

interface RoleDetailsPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: RoleDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const role = await getPublishedCareerRoleBySlug(slug);

  if (!role) {
    return {
      title: "Role Not Found",
    };
  }

  return {
    title: role.title,
    description: role.description,
  };
}

export default async function CareerRoleDetailsPage({
  params,
}: RoleDetailsPageProps) {
  const { slug } = await params;
  const role = await getPublishedCareerRoleBySlug(slug);

  if (!role) {
    notFound();
  }

  return (
    <>
      {/* 30vh Hero Banner Header */}
      <section className="relative w-full mw-contact-hero-height flex items-center overflow-hidden bg-mw-navy text-white border-b border-mw-border">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/banners/bg-banner.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[rgba(20,26,56,0.65)]"
        />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-gutter-lg md:px-12 py-6 sm:py-8 flex flex-col justify-center">
          <div className="flex flex-col items-start text-left gap-3">
            <Reveal>
              <h1
                id="role-title"
                className="mw-hero-heading-shadow mw-h1 text-white"
              >
                {role.title}
              </h1>
            </Reveal>

            <Reveal delayMs={80}>
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-2 mw-label text-white/90"
              >
                <Link
                  href="/"
                  className="transition-colors duration-150 hover:text-mw-cyan-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan-light rounded-sm"
                >
                  Home
                </Link>
                <span aria-hidden="true" className="text-mw-cyan-light">
                  &gt;
                </span>
                <Link
                  href="/careers"
                  className="transition-colors duration-150 hover:text-mw-cyan-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan-light rounded-sm"
                >
                  Careers
                </Link>
                <span aria-hidden="true" className="text-mw-cyan-light">
                  &gt;
                </span>
                <span aria-current="page" className="text-mw-cyan-light font-semibold">
                  {role.title}
                </span>
              </nav>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Role Details */}
      <section className="bg-mw-white border-b border-mw-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-14 md:py-20">
          <div className="w-full flex flex-col gap-7">
            <Reveal delayMs={0}>
              <div>
                <Link
                  href="/careers"
                  className="inline-flex items-center gap-1.5 mw-btn-text text-mw-blue hover:text-mw-navy transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan rounded-sm"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back to Careers</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delayMs={60}>
              <div className="flex flex-col gap-3">
                <span className="mw-label uppercase tracking-[0.12em] text-mw-blue">
                  Role Overview
                </span>
                <h2 className="mw-h2 text-mw-navy">
                  {role.title}
                </h2>
                <p className="mw-paragraph text-mw-muted text-pretty">
                  {role.description}
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <div className="p-6 rounded-lg bg-mw-surface border border-mw-border flex flex-col gap-4">
                <span className="mw-label uppercase tracking-[0.12em] text-mw-blue">
                  Role Summary
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <p className="mw-caption text-mw-muted">
                    Location:{" "}
                    <span
                      id="summary-location"
                      className="font-semibold text-mw-navy"
                    >
                      {role.location}
                    </span>
                  </p>
                  <p className="mw-caption text-mw-muted">
                    Type:{" "}
                    <span id="summary-type" className="font-semibold text-mw-navy">
                      {role.employmentType}
                    </span>
                  </p>
                  <p className="mw-caption text-mw-muted">
                    Department:{" "}
                    <span
                      id="summary-department"
                      className="font-semibold text-mw-navy"
                    >
                      {role.department}
                    </span>
                  </p>
                  <p className="mw-caption text-mw-muted">
                    Role Code:{" "}
                    <span
                      id="summary-code"
                      className="font-semibold text-mw-navy tabular-nums"
                    >
                      {role.code}
                    </span>
                  </p>
                </div>
                {role.keywords.length > 0 ? (
                  <div className="pt-1 flex flex-wrap gap-1.5">
                    {role.keywords.slice(0, 6).map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-sm bg-mw-white border border-mw-border mw-label text-mw-navy"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <div
                aria-labelledby="minimum-requirements-heading"
                className="p-5 sm:p-7 rounded-lg bg-mw-white border border-mw-border flex flex-col gap-6"
              >
                <h3
                  id="minimum-requirements-heading"
                  className="mw-h3 font-bold text-mw-navy"
                >
                  Minimum Requirements
                </h3>

                {role.requirements.technicalSkills.length > 0 ? (
                  <div className="flex flex-col gap-2.5">
                    <h4 className="mw-h4 text-mw-blue">Technical Skills</h4>
                    <ul className="flex flex-col gap-2">
                      {role.requirements.technicalSkills.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 mw-paragraph text-mw-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 rounded-full bg-mw-cyan shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {role.requirements.softSkills.length > 0 ? (
                  <div className="flex flex-col gap-2.5">
                    <h4 className="mw-h4 text-mw-blue">Soft Skills</h4>
                    <ul className="flex flex-col gap-2">
                      {role.requirements.softSkills.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 mw-paragraph text-mw-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 rounded-full bg-mw-cyan shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-mw-border/70">
                  <div className="flex flex-col gap-1.5">
                    <h4 className="mw-h4 text-mw-blue">Relevant Experience</h4>
                    <p className="mw-paragraph text-mw-muted text-pretty">
                      {role.requirements.relevantExperience ||
                        "Will be discussed during screening."}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <h4 className="mw-h4 text-mw-blue">Qualifications</h4>
                    <p className="mw-paragraph text-mw-muted text-pretty">
                      {role.requirements.qualifications ||
                        "Will be discussed during screening."}
                    </p>
                  </div>
                </div>

                {role.requirements.otherRequirements &&
                role.requirements.otherRequirements.length > 0 ? (
                  <div className="flex flex-col gap-2.5 pt-2 border-t border-mw-border/70">
                    <h4 className="mw-h4 text-mw-blue">
                      Other Role-Specific Requirements
                    </h4>
                    <ul className="flex flex-col gap-2">
                      {role.requirements.otherRequirements.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 mw-paragraph text-mw-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 rounded-full bg-mw-cyan shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </Reveal>

            <Reveal delayMs={100}>
              <CareerApplicationForm roleSlug={role.id} roleTitle={role.title} />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
