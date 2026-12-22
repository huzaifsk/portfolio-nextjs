import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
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
      <SectionHeading index="08">Contact</SectionHeading>

      <div className="grid grid-cols-1 gap-px bg-[var(--grid-border-color)] md:grid-cols-[1fr_260px]">
        <div className="bg-[var(--grid-surface)] px-5 py-10 sm:px-8">
          <Reveal className="space-y-6">
            <p className="max-w-[58ch] text-normal text-[var(--grid-text-secondary)]">
              Available for frontend engineering roles, product-focused freelance work,
              and teams that care about performance, accessibility, and clear UX.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${personalData.email}`}
                aria-label={`Email ${personalData.name} at ${personalData.email}`}
                className={cn(
                  buttonVariants({}),
                  "min-h-[44px] gap-2 px-4 text-xs uppercase tracking-[0.08em]"
                )}
              >
                <Mail aria-hidden="true" className="size-4 shrink-0" />
                <span>Let&apos;s talk</span>
              </a>

              <a
                href={personalData.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open WhatsApp to chat with ${personalData.name}`}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "min-h-[44px] gap-2 px-4 text-xs uppercase tracking-[0.08em]"
                )}
              >
                <WhatsAppIcon aria-hidden="true" className="size-4 shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>

              <CalBookingModal />
            </div>
          </Reveal>
        </div>

        <div className="flex flex-col divide-y divide-[var(--grid-border-color)] bg-[var(--grid-surface)]">
          <div className="flex items-center gap-2 px-5 py-5 font-mono text-xs uppercase tracking-wider text-[var(--grid-text-secondary)] sm:px-6">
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
                className="flex min-h-[52px] min-w-[44px] items-center justify-center bg-[var(--grid-surface)] text-[var(--grid-text-secondary)] transition-colors duration-150 hover:bg-[var(--grid-surface-elevated)] hover:text-[var(--grid-text-primary)]"
              >
                <SocialIcon aria-hidden="true" kind={social.kind} className="size-5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
