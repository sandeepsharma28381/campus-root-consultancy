import type { Metadata } from "next";
import { ShieldCheck, Target, Eye } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { CORE_VALUES } from "@/lib/content";
import { getPublicSiteSettings } from "@/lib/settings";
import { getPublishedTeamMembers } from "@/lib/data";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Primitives";
import { EnquiryCtaBanner } from "@/components/sections/EnquiryCtaBanner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Campus Root Consultancy's mission, vision, and values supporting students across India from Agra, Uttar Pradesh.",
};

export default async function AboutPage() {
  const [settings, teamMembers] = await Promise.all([
    getPublicSiteSettings(),
    getPublishedTeamMembers(),
  ]);

  const showStory = settings.aboutStory.isPublished && settings.aboutStory.text.length > 0;
  const showTeam = settings.teamSectionEnabled && teamMembers.length > 0;

  return (
    <div>
      <PageHeader
        eyebrow="About Us"
        title={BUSINESS.name}
        description="Campus Root Consultancy is an education guidance and admission support organisation based in Agra, Uttar Pradesh, serving students across India through online and offline counselling."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Mission & Vision */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card className="p-7">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-forest-soft text-forest">
              <Target className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-heading text-xl font-semibold text-navy">
              Our Mission
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Empower students with knowledge, guidance and educational opportunities.
            </p>
          </Card>

          <Card className="p-7">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-navy-soft text-navy">
              <Eye className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-heading text-xl font-semibold text-navy">
              Our Vision
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Become a trusted education guidance platform connecting students with
              meaningful opportunities.
            </p>
          </Card>
        </div>
      </section>

      {/* Story — strictly hidden until filled & published by Admin */}
      {showStory ? (
        <section className="border-y border-line bg-white">
          <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-forest">
              Our Story
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold text-navy sm:text-3xl">
              How Campus Root Consultancy began
            </h2>
            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-muted sm:text-base">
              {settings.aboutStory.text}
            </p>
          </div>
        </section>
      ) : null}

      {/* Core Values */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-forest">
              Our Values
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold text-navy sm:text-3xl">
              Six principles that guide every conversation
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((value) => (
              <Card key={value.title} className="bg-cream/40">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-gold-soft text-navy">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-navy">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {value.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team — strictly hidden until real team members are published in Admin */}
      {showTeam ? (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-forest">
              Our Team
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold text-navy sm:text-3xl">
              People behind Campus Root Consultancy
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <Card key={member.id}>
                <h3 className="font-heading text-lg font-semibold text-navy">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-forest">
                  {member.role_title}
                </p>
                {member.bio ? (
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {member.bio}
                  </p>
                ) : null}
              </Card>
            ))}
          </div>
        </section>
      ) : null}

      <EnquiryCtaBanner />
    </div>
  );
}
