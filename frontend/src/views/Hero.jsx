import { ArrowRight, Globe, Award, Zap, ChevronRight } from "lucide-react";
import Link from "next/link";

function Hero() {
  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden bg-[#F0F9FF] pt-24">
      {/* Soft blue atmosphere */}
      <div className="hero-atmosphere" aria-hidden="true">
        <div className="hero-glow-blob hero-glow-blob--blue" />
        <div className="hero-glow-blob hero-glow-blob--cyan" />
        <div className="hero-orb hero-orb--primary" />
        <div className="hero-orb hero-orb--secondary" />
        <div className="hero-grid" />
      </div>

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-96px)] w-full max-w-7xl items-center gap-12 px-6 py-16 sm:px-8 lg:grid-cols-2 lg:px-12">
        <div className="relative z-10">
          {/* Hero headline — staggered fade-in on page load */}
          <h1
            className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-tight text-[#10243A] sm:text-6xl lg:text-7xl"
          >
            Innovate.<br />
            <span className="bg-gradient-to-r from-[#00629B] via-[#0284C7] to-[#29A9E0] bg-clip-text text-transparent">Connect.</span><br />
            Create.
          </h1>

          <p
            className="mt-6 max-w-xl text-base leading-7 text-[#526477] sm:text-lg sm:leading-8"
          >
            A vibrant community of students passionate about technology,
            cutting-edge research, hands-on engineering and building solutions
            for a better tomorrow.
          </p>

          {/* Action Buttons */}
          <div
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/events"
              className="btn-animate group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#00629B] via-[#0074B5] to-[#0086CE] px-7 py-3.5 font-semibold text-white shadow-md shadow-[#00629B]/25 transition-all duration-300 hover:-translate-y-0.5 hover:from-[#004F7D] hover:to-[#0074B5] hover:shadow-lg hover:shadow-[#00629B]/35 active:scale-95"
            >
              <span>Explore Events</span>
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/about"
              className="btn-animate group inline-flex items-center gap-2 rounded-full border border-[#DCE5EC] bg-white/95 px-7 py-3.5 font-semibold text-[#10243A] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00629B]/35 hover:bg-gradient-to-r hover:from-white hover:to-[#E6F4FB] hover:text-[#00629B] active:scale-95"
            >
              <span>Discover IEEE</span>
              <ChevronRight size={16} className="text-[#00629B] transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Feature Badges */}
          <div
            className="mt-12 flex flex-wrap gap-3 border-t border-[#10243A]/10 pt-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/70 bg-gradient-to-r from-blue-50 to-sky-100/70 px-3.5 py-2 text-xs font-semibold text-blue-900 shadow-xs">
              <Zap size={14} className="text-[#00629B]" />
              <span>Technical Workshops</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/70 bg-gradient-to-r from-blue-50 to-sky-100/70 px-3.5 py-2 text-xs font-semibold text-blue-900 shadow-xs">
              <Award size={14} className="text-[#00629B]" />
              <span>Project Mentorship</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/70 bg-gradient-to-r from-blue-50 to-sky-100/70 px-3.5 py-2 text-xs font-semibold text-blue-900 shadow-xs">
              <Globe size={14} className="text-[#00629B]" />
              <span>Global Community</span>
            </div>
          </div>
        </div>

        {/* Right Showcase */}
        <div
          className="relative hidden lg:block"
        >
          <div className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-[#00629B]/15 via-[#29A9E0]/15 to-[#B9E2F5]/30 blur-3xl" />

          <svg
            className="hero-blueprint"
            viewBox="0 0 640 560"
            fill="none"
            aria-hidden="true"
          >
            <circle className="hero-blueprint-ring" cx="320" cy="280" r="248" />
            <circle className="hero-blueprint-ring hero-blueprint-ring--dashed" cx="320" cy="280" r="218" />
            <ellipse className="hero-blueprint-ring" cx="320" cy="280" rx="286" ry="152" transform="rotate(-28 320 280)" />
            <ellipse className="hero-blueprint-ring hero-blueprint-ring--dashed" cx="320" cy="280" rx="276" ry="142" transform="rotate(28 320 280)" />
            <g className="hero-blueprint-globe">
              <circle cx="320" cy="280" r="188" />
              <ellipse cx="320" cy="280" rx="188" ry="62" />
              <ellipse cx="320" cy="280" rx="82" ry="188" />
              <ellipse cx="320" cy="280" rx="82" ry="188" transform="rotate(45 320 280)" />
              <path d="M132 280h376M320 92v376" />
            </g>
            <path
              className="hero-blueprint-trace"
              d="M52 136h76l40 40h58m356-54h-70l-40 40h-60M54 424h74l40-40h64m354 48h-72l-40-40h-58"
            />
            <g className="hero-blueprint-orbit">
              <circle cx="320" cy="32" r="4" />
              <circle cx="320" cy="32" r="10" className="hero-blueprint-halo" />
            </g>
            <g className="hero-blueprint-orbit hero-blueprint-orbit--reverse">
              <circle cx="320" cy="62" r="3" />
            </g>
            <circle className="hero-blueprint-node" cx="128" cy="136" r="4" />
            <circle className="hero-blueprint-node" cx="512" cy="122" r="4" />
            <circle className="hero-blueprint-node" cx="128" cy="424" r="4" />
            <circle className="hero-blueprint-node" cx="508" cy="432" r="4" />
          </svg>

          <div className="relative flex h-[520px] items-center justify-center">
            {/* Floating Card 1 */}
            <div className="glass-card absolute -left-6 top-8 z-20 flex items-center gap-3 rounded-2xl border border-blue-100 px-4 py-3 shadow-[0_12px_28px_rgba(16,36,58,0.08)]">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#00629B] to-[#29A9E0] text-white shadow-sm shadow-blue-500/25">
                <Zap size={20} />
              </div>
              <div>
                <p className="text-xs font-medium text-[#526477]">Student Community</p>
                <p className="text-sm font-bold text-[#10243A]">250+ Members</p>
              </div>
            </div>

            {/* Central Showcase Card */}
            <div className="glass-card-interactive relative z-10 w-full max-w-lg rounded-3xl p-8 shadow-[0_20px_50px_rgba(16,36,58,0.1)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#00629B] via-[#29A9E0] to-[#B9E2F5]" />

              <div className="img-zoom-wrap flex min-h-[290px] items-center justify-center rounded-2xl border border-[#DCE5EC] bg-gradient-to-b from-[#F8FCFF] to-[#E6F4FB] p-6 shadow-inner">
                <img
                  src="/assets/ieee-rnsit-sb-logo-featured.png"
                  alt="IEEE RNSIT Student Branch"
                  className="img-zoom h-auto max-h-64 w-full object-contain filter drop-shadow-[0_4px_12px_rgba(0,98,155,0.08)]"
                />
              </div>
            </div>

            {/* Floating Card 2 */}
            <div className="glass-card absolute -right-4 bottom-10 z-20 flex items-center gap-3 rounded-2xl border border-blue-100 px-4 py-3 shadow-[0_12px_28px_rgba(16,36,58,0.08)]">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#00629B] to-[#29A9E0] text-white shadow-sm shadow-blue-500/25">
                <Award size={20} />
              </div>
              <div>
                <p className="text-xs font-medium text-[#526477]">Annual Activities</p>
                <p className="text-sm font-bold text-[#10243A]">30+ Events &amp; Talks</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
