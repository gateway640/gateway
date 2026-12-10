import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

interface PreFooterCtaProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}

export function PreFooterCta({
  eyebrow = "Start Your Project",
  title = "Let's turn your ideas into digital success.",
  subtitle = "Talk to Gateway Webs today for a tailored website, Android/iOS mobile app, custom software, or #1 SEO growth roadmap.",
}: PreFooterCtaProps) {
  return (
    <section className="px-2.5 sm:px-5 md:px-6 pb-4 pt-6">
      <div className="relative overflow-hidden rounded-[24px] md:rounded-[32px] bg-[#0066CC] shadow-lg">
        <div className="absolute inset-0">
          <Image
            src="/images/sky-clouds.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-bottom"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,95,196,0.92) 0%, rgba(16,134,232,0.75) 65%, rgba(45,168,244,0.35) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6 py-16 sm:py-20 text-center">
          <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#D4FA4B]">
            • {eyebrow}
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl sm:text-4xl md:text-5xl font-medium tracking-[-0.03em] leading-[1.1] text-white">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-[15.5px] text-white/90 leading-relaxed">
            {subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#062E5C]/55 hover:bg-[#062E5C]/80 backdrop-blur-md border border-white/25 px-6 py-3.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-white transition-all"
            >
              <MessageCircle className="h-4 w-4 text-[#D4FA4B]" />
              WhatsApp Us
            </a>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-[#D4FA4B] hover:bg-[#c5ee31] pl-6 pr-2 py-2 text-[11px] font-bold tracking-[0.12em] uppercase text-[#0D0F12] shadow-md transition-all hover:-translate-y-0.5"
            >
              <span>Get Free Quote</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0D0F12] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
