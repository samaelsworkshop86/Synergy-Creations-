import {
  ABOUT_SECTIONS,
  COLLABORATION_ROSTER,
  PLACEHOLDER_SOCIALS,
} from '../data/presentationData';
import { GoldDiamondKicker, GoldNetworkLines } from '../components/SiteLayout';

export function AboutPage() {
  return (
    <>
      {/* Studio Manifesto Intro */}
      <section className="relative pt-14 pb-10 lg:pt-20 lg:pb-14 border-b border-[#C5AE89]/20 overflow-hidden">
        <GoldNetworkLines className="absolute -top-4 right-0 w-[420px] h-[250px] opacity-75" />
        <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <GoldDiamondKicker label="About Synergy Creations" compact />
          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium text-[#F1EBDD] leading-[1.12] max-w-3xl [text-wrap:balance]">
            Where ideas become <em className="italic text-[#C5AE89] font-normal">creations</em> —
            guided by human direction.
          </h1>
        </div>
      </section>

      {/* Seven Studio Editorial Sections */}
      <section className="py-14 lg:py-20 border-b border-[#222833]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 min-w-0">
          <div className="lg:col-span-4 min-w-0">
            <GoldDiamondKicker label="Studio Monograph" compact />
            <p className="text-sm text-[#91A9C5] mt-1 leading-relaxed max-w-sm">
              Seven foundational chapters outlining purpose, philosophy, vision, creative
              disciplines, process, tooling, and future direction.
            </p>
          </div>
          <div className="lg:col-span-8 min-w-0 divide-y divide-[#222833]">
            {ABOUT_SECTIONS.map((sec) => (
              <div key={sec.number} className="py-7 first:pt-0 last:pb-0">
                <div className="flex items-baseline gap-3">
                  <span className="font-label text-xs text-[#C5AE89] tabular-nums shrink-0">
                    {sec.number}.
                  </span>
                  <h2 className="font-editorial text-xl sm:text-2xl text-[#F1EBDD] font-medium">
                    {sec.heading}
                  </h2>
                </div>
                <p className="text-sm text-[#91A9C5] mt-3 leading-relaxed max-w-2xl sm:pl-7">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Honest Human + AI Collaboration */}
      <section className="py-14 lg:py-20 border-b border-[#222833] bg-[#13171E]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-10">
            <GoldDiamondKicker label="08. The Collaboration" compact />
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#F1EBDD] font-medium">
              Human Authorship &amp;{' '}
              <em className="italic text-[#C5AE89] font-normal">AI Collaboration</em>
            </h2>
            <p className="text-sm text-[#91A9C5] mt-2.5 leading-relaxed">
              Synergy Creations presents its working structure honestly: human creative ownership
              supported by specialized AI collaborators. AI collaborators never hold ownership or
              final decision-making authority.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 min-w-0">
            {COLLABORATION_ROSTER.map((member) => (
              <div
                key={member.name}
                className={`rounded-sm p-6 border min-w-0 ${
                  member.isOwner
                    ? 'bg-[#171C24] border-[#C5AE89]/55'
                    : 'bg-[#101318] border-[#222833]'
                }`}
              >
                <p className="font-label text-[11px] uppercase tracking-wider text-[#C5AE89]">
                  {member.badge}
                </p>
                <h3 className="font-editorial text-2xl text-[#F1EBDD] font-medium mt-2">
                  {member.name}
                </h3>
                <p className="text-xs text-[#F1EBDD]/90 font-medium mt-1.5 leading-snug">
                  {member.role}
                </p>
                <p className="text-xs sm:text-sm text-[#91A9C5] mt-3 leading-relaxed">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social & Contact Placeholders */}
      <section className="py-14 lg:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="bg-[#171C24] border border-[#222833] rounded-sm p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="min-w-0">
              <GoldDiamondKicker label="Contact & Channels (Placeholders)" compact />
              <h2 className="font-editorial text-xl sm:text-2xl text-[#F1EBDD] font-medium">
                Studio Correspondence &amp; External Profiles
              </h2>
              <p className="text-xs sm:text-sm text-[#91A9C5] mt-1.5">
                Official studio links and contact addresses are shown as placeholders only.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 shrink-0">
              {PLACEHOLDER_SOCIALS.map((s) => (
                <div
                  key={s.channel}
                  className="bg-[#101318] border border-[#222833] rounded-sm px-4 py-3 text-center"
                >
                  <p className="text-xs text-[#F1EBDD] font-medium">{s.channel}</p>
                  <p className="font-label text-[11px] text-[#91A9C5] mt-0.5">Placeholder</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
