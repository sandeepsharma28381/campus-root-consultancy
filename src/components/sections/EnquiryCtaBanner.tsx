import { ArrowRight, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/constants";
import { LinkButton } from "@/components/ui/Button";

export function EnquiryCtaBanner({
  title = "Ready to discuss your study options?",
  description = "Share your qualification and goals for a calm, transparent counselling conversation — online anywhere in India or in person in Agra.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-navy px-6 py-10 text-white sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-gold">
            Free Initial Guidance
          </p>
          <h2 className="mt-2 font-heading text-2xl font-semibold text-white sm:text-3xl">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
            {description}
          </p>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
          <LinkButton href="/apply" variant="gold" size="lg">
            Apply Now
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </LinkButton>
          <LinkButton
            href={getWhatsAppUrl()}
            variant="outline"
            size="lg"
            external
            className="border-white/30 bg-transparent text-white hover:border-gold hover:bg-white/10 hover:text-gold"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
