import Link from "next/link";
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
    <section id="contact" className="py-12 sm:py-14 lg:py-16">
      <Reveal className="space-y-6 sm:space-y-8 lg:space-y-10">
        <SectionHeading>Get in Touch</SectionHeading>

        <div className="space-y-8">
          <div className="space-y-4">
            <p className="max-w-xl text-normal text-zinc-600 dark:text-zinc-400">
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
                  "bg-black hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-200 text-white dark:text-black inline-flex items-center gap-2 text-sm"
                )}
              >
                <WhatsAppIcon aria-hidden="true" className="h-4 w-4" />
                Start a conversation
              </a>

              <CalBookingModal />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 sm:gap-6">
            {socialLinks.map((social, index) => (
              <Reveal key={social.label} delay={index * 0.08}>
                <Link
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${personalData.name} on ${social.label}`}
                  className="flex items-center text-normal text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  <SocialIcon kind={social.kind} className="h-5 w-5" />
                </Link>
              </Reveal>
            ))}
          </div>

          <p className="text-normal text-zinc-500 dark:text-zinc-500">
          📍 {personalData.location}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
