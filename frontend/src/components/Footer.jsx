"use client";

import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Home,
  Info,
  CalendarDays,
  Users,
  ExternalLink,
  Cpu,
  Send,
} from "lucide-react";

function InstagramIcon({ size = 21 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}

function LinkedinIcon({ size = 21 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const exploreLinks = [
  { label: "Home", href: "/", Icon: Home },
  { label: "About SB", href: "/about", Icon: Info },
  { label: "Events", href: "/events", Icon: CalendarDays },
  { label: "Team", href: "/team", Icon: Users },
];

function SocialLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/70 bg-white/10 text-white transition-all duration-200 hover:-translate-y-1 hover:border-cyan-300 hover:bg-white/20 hover:text-cyan-300"
    >
      {children}
    </a>
  );
}

function FooterLink({ href, Icon, children }) {
  return (
    <li className="min-w-0">
      <Link
        href={href}
        className="group inline-flex min-w-0 items-center gap-3 py-2 text-base font-medium text-[#102B48] transition-colors hover:text-[#007DB8] max-sm:py-1.5 max-sm:text-sm"
      >
        <Icon
          size={21}
          strokeWidth={1.9}
          className="shrink-0 text-[#087BB8] transition-transform group-hover:translate-x-1"
        />
        <span className="min-w-0">{children}</span>
      </Link>
    </li>
  );
}

function ContactItem({ Icon, title, children }) {
  return (
    <div className="flex min-w-0 items-start gap-4 max-sm:gap-3">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/40 bg-white/20 text-[#003B68] shadow-sm max-sm:h-10 max-sm:w-10">
        <Icon size={21} strokeWidth={1.9} />
      </span>

      <div className="min-w-0 flex-1 pt-0.5">
        <p className="text-base font-bold text-[#071B36] max-sm:text-sm">
          {title}
        </p>
        <div className="mt-0.5 break-words text-sm leading-6 text-[#102E4D] [overflow-wrap:anywhere] sm:text-base max-sm:leading-5">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative isolate w-full min-w-0 overflow-hidden border-t border-[#D5EAF6] bg-[linear-gradient(180deg,#FFFFFF_0%,#EAF7FF_24%,#1688CC_57%,#064B88_76%,#00142F_100%)] text-[#071B36]">
      {/* Background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-40 h-80 w-96 rounded-full border-[22px] border-[#D9F0FC]/60"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-20 h-80 w-96 rounded-full bg-[#BDEAFF]/30 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1600px] min-w-0 px-6 pb-0 pt-12 sm:px-10 sm:pt-14 lg:px-16 max-sm:px-5 max-sm:pt-9">
        {/* Main footer content */}
        <div className="grid min-w-0 grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1.15fr] lg:gap-14 max-sm:gap-8">
          {/* Brand */}
          <div className="min-w-0 lg:pr-4">
            <Link href="/" aria-label="IEEE RNSIT Student Branch home">
              <img
                src="/assets/ieee-rnsit-sb-logo-black.png"
                alt="IEEE RNSIT Student Branch"
                className="h-auto w-[250px] max-w-full object-contain object-left max-sm:w-[220px]"
              />
            </Link>

            <div className="mt-6 h-1.5 w-28 rounded-full bg-[#13D5F2] max-sm:mt-4" />

            <h3 className="mt-6 text-xl font-bold tracking-tight text-[#071B36] max-sm:mt-4 max-sm:text-lg">
              IEEE Student Branch, RNSIT
            </h3>

            <p className="mt-3 max-w-lg text-base leading-7 text-[#102E4D] max-sm:mt-2 max-sm:text-sm max-sm:leading-6">
              Fostering technical innovation, engineering excellence, and
              academic collaboration through IEEE&apos;s global network of
              420,000+ professionals.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 max-sm:mt-5 max-sm:gap-2.5">
              <SocialLink
                href="https://www.instagram.com/ieee_rnsit_sb/"
                label="Instagram"
              >
                <InstagramIcon />
              </SocialLink>

              <SocialLink
                href="https://www.linkedin.com/company/ieee-rnsit-sb/"
                label="LinkedIn"
              >
                <LinkedinIcon />
              </SocialLink>

              <SocialLink
                href="mailto:ieeestudentbranchrnsit@gmail.com"
                label="Email"
              >
                <Mail size={21} />
              </SocialLink>

              <SocialLink
                href="https://www.rnsit.ac.in/"
                label="RNSIT website"
              >
                <ExternalLink size={21} />
              </SocialLink>
            </div>
          </div>

          {/* Explore */}
          <div className="min-w-0 pt-1">
            <div className="flex items-center gap-3">
              <Cpu size={27} className="shrink-0 text-[#087BB8]" strokeWidth={1.9} />
              <h4 className="text-2xl font-bold tracking-tight text-[#071B36] max-sm:text-xl">
                Explore
              </h4>
            </div>

            <div className="mt-4 h-1.5 w-20 rounded-full bg-[#13D5F2] max-sm:mt-3" />

            <ul className="mt-5 grid grid-cols-1 gap-x-5 gap-y-1 max-sm:mt-3 max-sm:grid-cols-2 max-sm:gap-x-3">
              {exploreLinks.map(({ label, href, Icon }) => (
                <FooterLink key={label} href={href} Icon={Icon}>
                  {label}
                </FooterLink>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="min-w-0 pt-1">
            <div className="flex items-center gap-3">
              <Send size={27} className="shrink-0 text-[#087BB8]" strokeWidth={1.9} />
              <h4 className="text-2xl font-bold tracking-tight text-[#071B36] max-sm:text-xl">
                Contact &amp; Campus
              </h4>
            </div>

            <div className="mt-4 h-1.5 w-20 rounded-full bg-[#13D5F2] max-sm:mt-3" />

            <div className="mt-5 grid min-w-0 grid-cols-1 gap-4 max-sm:mt-4 max-sm:gap-4">
              <ContactItem Icon={Phone} title="SB Chair">
                <a
                  href="tel:+919606592647"
                  className="font-semibold text-[#007FC1] hover:text-[#005A91]"
                >
                  +91 96065 92647
                </a>
              </ContactItem>

              <ContactItem Icon={Mail} title="Email">
                <a
                  href="mailto:ieeestudentbranchrnsit@gmail.com"
                  className="break-all hover:text-[#007FC1]"
                >
                  ieeestudentbranchrnsit@gmail.com
                </a>
              </ContactItem>

              <ContactItem Icon={MapPin} title="Campus Location">
                RNSIT Campus, RR Nagar, Bengaluru – 560098, Karnataka, India
              </ContactItem>

              <ContactItem Icon={Clock} title="SB Lab Hours">
                Mon – Sat: 9:00 AM – 5:00 PM
              </ContactItem>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="relative z-10 mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/60 py-5 text-center sm:flex-row sm:text-left max-sm:mt-7 max-sm:gap-2.5 max-sm:py-4">
          <p className="max-w-full text-xs leading-5 text-white sm:text-sm">
            © 2026 IEEE Student Branch, RNSIT. Advancing Technology for Humanity.
          </p>

          <p className="flex max-w-full items-center justify-center text-xs text-white sm:text-sm">
            <span className="mr-2 shrink-0 font-mono text-xl font-bold text-[#13D5F2] sm:mr-3">
              {"</>"}
            </span>
            <span>
              Built by{" "}
              <span className="font-bold text-[#13D5F2]">
                IEEE SB RNSIT Tech Team
              </span>
            </span>
          </p>
        </div>

        {/* Continuous IEEE watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative -mt-1 h-[190px] overflow-hidden sm:h-[230px] lg:h-[250px] max-sm:h-[105px]"
        >
          <div
            className="absolute left-1/2 top-0 whitespace-nowrap font-black italic leading-[0.8] text-white/[0.12]"
            style={{
              fontFamily: "Arial Black, Arial, sans-serif",
              fontSize: "clamp(190px, 31vw, 440px)",
              letterSpacing: "-0.065em",
              transform: "translateX(-50%) skewX(-12deg) scaleX(1.04)",
              transformOrigin: "top center",
            }}
          >
            IEEE
          </div>
        </div>
      </div>
    </footer>
  );
}
