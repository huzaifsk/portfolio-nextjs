import Link from "next/link";
import { MapPin } from "lucide-react";
import { personalData } from "@/data/personal";
import { buttonVariants } from "@/components/ui/button";
import { SocialIcon, WhatsAppIcon } from "@/components/social-icons";
import { socialLinks } from "@/data/site";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { CalBookingModal } from "@/components/cal-booking-modal";
import { cn } from "@/lib/utils";

export function Contact() {
  return (
    <section id="contact" className="editorial-screen-rule">
      <SectionHeading index="07">Get in Touch</SectionHeading>

      <div className="grid grid-cols-1 gap-px bg-[var(--grid-border-color)] md:grid-cols-[1fr_260px]">
        <div className="bg-[var(--grid-surface)] px-5 py-8 sm:px-8">
          <Reveal className="space-y-6">
            <p className="max-w-xl text-normal text-[var(--grid-text-secondary)]">
              Available for frontend engineering roles, product-focused freelance work,
              and teams that care about performance, accessibility, and polished user
              experience.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={personalData.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Start a WhatsApp conversation with ${personalData.name}`}
                className={cn(
                  buttonVariants({}),
                  "inline-flex items-center gap-2 text-xs uppercase tracking-[0.08em]"
                )}
              >
                <WhatsAppIcon aria-hidden="true" className="h-4 w-4" />
                Start a conversation
              </a>

              <CalBookingModal />
            </div>
          </Reveal>
        </div>

        <div className="flex flex-col divide-y divide-[var(--grid-border-color)] bg-[var(--grid-surface)]">
          <div className="flex items-center gap-2 px-5 py-5 text-sm text-[var(--grid-text-secondary)] sm:px-6">
            <MapPin aria-hidden="true" className="size-4 shrink-0" />
            <span>{personalData.location}</span>
          </div>

          <div className="grid flex-1 grid-cols-3 gap-px bg-[var(--grid-border-color)]">
            {socialLinks.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${personalData.name} on ${social.label}`}
                className="flex items-center justify-center bg-[var(--grid-surface)] py-5 text-[var(--grid-text-secondary)] transition-colors hover:bg-[var(--grid-surface-elevated)] hover:text-[var(--grid-text-primary)]"
              >
                <SocialIcon kind={social.kind} className="h-5 w-5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
