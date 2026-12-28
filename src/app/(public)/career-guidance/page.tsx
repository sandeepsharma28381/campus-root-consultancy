import type { Metadata } from "next";
import { ArrowRight, Compass, Users, BookOpenCheck } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Primitives";
import { LinkButton } from "@/components/ui/Button";
import { EnquiryCtaBanner } from "@/components/sections/EnquiryCtaBanner";

export const metadata: Metadata = {
  title: "Career Guidance",
  description:
    "Stream selection and structured career counselling for students and parents exploring academic pathways across India.",
};

const STREAMS = [
  {
    title: "After Class 10 — Stream Selection",
    description:
      "Compare Science, Commerce, Arts / Humanities, and diploma pathways based on subject comfort, curiosity, and future study flexibility.",
    points: [
      "Discuss favourite subjects and learning styles",
      "Understand which degrees keep which doors open",
      "Balance academic confidence with realistic study habits",
    ],
  },
  {
    title: "After Class 12 — Degree Pathways",
    description:
      "Explore undergraduate programmes (BA, BBA, BCA, B.Com, B.Sc, B.Tech, B.Ed) and flexible formats without rushing into peer-pressure choices.",
    points: [
      "Clarify interests across business, tech, science, education, and humanities",
      "Compare regular, online, and distance-learning structures",
      "Build a calm shortlist of verified institutions",
    ],
  },
  {
    title: "After Graduation — Higher Studies & Transition",
    description:
      "Review postgraduate degrees (MA, MBA, MCA, M.Com, M.Sc, M.Tech), diplomas, and skill-oriented choices alongside work or family plans.",
    points: [
      "Assess whether full-time or flexible study fits your schedule",
      "Review official entrance requirements and timelines",
      "Organise documentation and application priorities early",
    ],
  },
];

export default function CareerGuidancePage() {
  return (
    <div>
      <PageHeader
        eyebrow="Career Guidance"
        title="Stream selection and thoughtful counselling for every stage"
        description="Good career decisions begin with honest reflection—not hype or guarantees. We help students and parents explore options clearly before choosing a stream, course, or institution."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Career Guidance" },
        ]}
      >
        <LinkButton href="/apply?type=counselling" variant="gold" size="md">
          Request Free Counselling
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </LinkButton>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {STREAMS.map((stream) => (
            <Card key={stream.title} className="flex flex-col p-7">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-forest-soft text-forest">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-heading text-lg font-semibold text-navy">
                {stream.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {stream.description}
              </p>
              <ul className="mt-4 space-y-2 border-t border-line pt-4 text-sm text-navy/90">
                {stream.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card className="bg-white p-7">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-soft text-navy">
                <Users className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-navy">
                Parent-inclusive discussions
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Students under 18 require parent or guardian involvement and verified
              consent before formal counselling follow-ups. We welcome parents to
              join online or in-person sessions so families decide together.
            </p>
          </Card>

          <Card className="bg-white p-7">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-soft text-navy">
                <BookOpenCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-navy">
                Realistic expectations
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Our role is to inform and support. Career outcomes, employment, and
              admissions depend on each student&apos;s own effort and the decisions
              of independent institutions and employers.
            </p>
          </Card>
        </div>
      </section>

      <EnquiryCtaBanner
        title="Book a stream or course guidance conversation"
        description="Speak with Campus Root Consultancy online or in Agra to explore options calmly with zero pressure."
      />
    </div>
  );
}
