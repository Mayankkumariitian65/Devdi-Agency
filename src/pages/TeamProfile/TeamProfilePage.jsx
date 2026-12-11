import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, Github, GraduationCap, Linkedin, Mail } from 'lucide-react';
import { getTeamMemberBySlug, teamMembers } from '../../data/team';
import { buildMailtoUrl, isConfiguredUrl } from '../../data/siteConfig';
import { ImageReveal, TextReveal, TiltCard } from '../../components/MotionPrimitives';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export default function TeamProfilePage() {
  const { slug } = useParams();
  const member = getTeamMemberBySlug(slug);

  useDocumentTitle(member ? `${member.name} | DEVdi Team` : 'Team Member Not Found | DEVdi');

  if (!member) {
    return (
      <div className="mx-auto max-w-4xl px-4 pt-32 pb-20 text-center">
        <h1 className="font-display text-3xl font-bold text-white">Team Member Not Found</h1>
        <p className="mt-3 text-sm text-[#B9B5CC]">We couldn&apos;t locate that team member profile.</p>
        <Link
          to="/#team"
          className="devdi-gradient-bg mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Team</span>
        </Link>
      </div>
    );
  }

  const currentIdx = teamMembers.findIndex((m) => m.slug === member.slug);
  const nextMember = teamMembers[(currentIdx + 1) % teamMembers.length];

  const initials = member.name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('');

  const hasLinkedIn = isConfiguredUrl(member.linkedinUrl);
  const hasGitHub = isConfiguredUrl(member.githubUrl);

  return (
    <div className="devdi-space-glow mx-auto max-w-6xl px-4 pt-28 pb-24 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/#team"
          className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/15 bg-[#09071A] px-4 py-1.5 text-xs font-semibold text-[#B9B5CC] transition-colors hover:border-[#35B8FF] hover:text-[#35B8FF]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Team</span>
        </Link>

        <Link
          to={`/team/${nextMember.slug}`}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/15 bg-[#09071A] px-4 py-1.5 text-xs font-semibold text-[#B9B5CC] transition-colors hover:border-[#35B8FF] hover:text-[#35B8FF]"
        >
          <span>Next: {nextMember.name}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Large Portrait Profile Showcase */}
      <TiltCard maxTilt={3} hoverScale={1.01} glowColor="rgba(139, 25, 255, 0.2)" className="mt-6">
        <section className="devdi-glass overflow-hidden rounded-3xl p-6 sm:p-10">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ImageReveal direction="left" delay={0.2}>
                <div
                  className="group relative h-[280px] w-full overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#050414] via-[#17102B] to-[#09071A] sm:h-[360px] lg:h-[430px]"
                  style={{ boxShadow: `0 28px 70px -18px ${member.accent}66` }}
                >
                  {member.photoUrl ? (
                    <img
                      src={member.photoUrl}
                      alt={member.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center text-white">
                      <div
                        className="absolute inset-0 opacity-25"
                        style={{
                          background: `radial-gradient(circle at 40% 35%, ${member.accent}, transparent 70%)`,
                        }}
                        aria-hidden="true"
                      />
                      <span className="relative flex h-32 w-32 items-center justify-center rounded-full border border-white/20 bg-[#050414]/80 font-display text-5xl font-bold transition-transform duration-500 group-hover:scale-105">
                        {initials}
                      </span>
                      <span className="relative mt-4 font-mono-code text-xs uppercase tracking-widest text-[#B9B5CC]">
                        Portrait Placeholder (src/data/team.js)
                      </span>
                    </div>
                  )}
                </div>
              </ImageReveal>
            </div>

            <div className="lg:col-span-7">
              <TextReveal direction="right" delay={0.18}>
                <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-[#35B8FF]">
                  DEVdi TEAM
                </p>
                <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
                  {member.name}
                </h1>
                <p className="mt-2.5 inline-flex items-center gap-2 text-base font-medium text-[#35B8FF]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  <span>{member.education}</span>
                </p>

                <p className="mt-5 text-base leading-relaxed text-[#B9B5CC] sm:text-[17px]">
                  {member.introduction}
                </p>

                <div className="mt-7">
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-[#B9B5CC]">
                    Focus Areas
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {member.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-white/15 bg-[#050414]/70 px-4 py-2 text-xs font-semibold text-white"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
                  {hasLinkedIn && (
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-[#050414]/75 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#35B8FF]"
                    >
                      <Linkedin className="h-4 w-4 text-[#35B8FF]" aria-hidden="true" />
                      <span>LinkedIn</span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                    </a>
                  )}

                  {hasGitHub && (
                    <a
                      href={member.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-[#050414]/75 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#8B19FF]"
                    >
                      <Github className="h-4 w-4 text-[#8B19FF]" aria-hidden="true" />
                      <span>GitHub</span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                    </a>
                  )}

                  <a
                    href={buildMailtoUrl(`Project Enquiry via ${member.name}'s Profile`)}
                    className="devdi-gradient-bg inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold text-white transition-transform hover:scale-[1.03]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Connect via DEVdi</span>
                  </a>
                </div>
              </TextReveal>
            </div>
          </div>
        </section>
      </TiltCard>
    </div>
  );
}
