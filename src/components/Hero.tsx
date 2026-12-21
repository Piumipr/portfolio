import { useState } from 'react';
import { AtSign, LayoutPanelLeft } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS, type SocialLink } from '../data/portfolio';
import HeroBackdrop3D from './HeroBackdrop3D';
import {
  GitHubIcon,
  HackerRankIcon,
  LinkedInIcon,
  MediumIcon,
  SparkleIcon,
} from './Icons';

function renderSocialIcon(id: SocialLink['id']) {
  switch (id) {
    case 'github':
      return <GitHubIcon className="h-[18px] w-[18px]" />;
    case 'linkedin':
      return <LinkedInIcon className="h-[18px] w-[18px]" />;
    case 'medium':
      return <MediumIcon className="h-[18px] w-[18px]" />;
    case 'hackerrank':
      return <HackerRankIcon className="h-[18px] w-[18px]" />;
  }
}

export function Hero() {
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-5 py-20 sm:px-8"
    >
      {/* Subtle radial ambient wash */}
      <div
        aria-hidden="true"
        className="hero-ambient pointer-events-none absolute inset-0"
      />

      {/* Interactive Three.js polyhedron, tech orbit & cursor constellation */}
      <HeroBackdrop3D />

      <div className="relative z-10 mx-auto w-full max-w-[820px] animate-fade-up">
        {/* Avatar + Two-line Headline (strictly 2 clean lines on desktop) */}
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-7">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-[#2a1e4d] shadow-[0_12px_36px_-12px_rgba(0,0,0,0.9)] sm:h-[118px] sm:w-[118px]">
            {!avatarFailed ? (
              <img
                src={PROFILE.avatarPath}
                alt={PROFILE.fullName}
                onError={() => setAvatarFailed(true)}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            ) : (
              <span className="text-2xl font-bold text-brand-200">PR</span>
            )}
          </div>

          <h1 className="text-[36px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[46px] md:text-[54px]">
            <span className="flex items-center gap-2.5 sm:whitespace-nowrap">
              <span>Hey, I&apos;m</span>
              <span className="text-brand-gradient">{PROFILE.firstName}</span>
              <SparkleIcon className="h-8 w-8 shrink-0 sm:h-10 sm:w-10" />
            </span>
            <span className="mt-1.5 block sm:whitespace-nowrap">
              <span>A </span>
              <span className="text-brand-gradient">{PROFILE.role}</span>
            </span>
          </h1>
        </div>

        {/* Direct, human intro */}
        <p className="mt-7 max-w-[600px] text-[16px] leading-[1.7] text-zinc-400 sm:text-[17px]">
          <strong className="font-semibold text-zinc-100">Full-stack developer</strong>{' '}
          with 2+ years of experience building web applications. Focused on clean
          interfaces, reliable APIs, and practical software with React, TypeScript,
          Tailwind CSS, and Laravel.
        </p>

        {/* Refined Actions + Social Links */}
        <div className="mt-9 flex flex-wrap items-center gap-3.5">
          <a
            href="#contact"
            className="btn-surface inline-flex items-center gap-2 rounded-xl border border-brand-400/35 bg-brand-500/15 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-brand-400/60 hover:bg-brand-500/25"
          >
            <AtSign className="h-4 w-4 text-brand-300" />
            <span>Contact Me</span>
          </a>

          <a
            href="#projects"
            className="btn-surface inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#0b0b13]/90 px-5 py-2.5 text-sm font-medium text-zinc-100 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-white/25 hover:bg-[#13131f]"
          >
            <LayoutPanelLeft className="h-4 w-4 text-zinc-400" />
            <span>View Projects</span>
          </a>

          <span aria-hidden="true" className="mx-1.5 hidden h-5 w-px bg-white/15 sm:block" />

          <div className="flex items-center gap-1.5">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-transparent text-zinc-400 transition-all hover:-translate-y-0.5 hover:border-white/10 hover:bg-white/[0.06] hover:text-white"
              >
                {renderSocialIcon(social.id)}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
