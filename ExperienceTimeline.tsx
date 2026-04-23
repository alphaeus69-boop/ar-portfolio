'use client';

import { useState } from 'react';

// ─── Types ────────────────────────────────────────────────────────────────────

type Achievement = string;

type Callout = {
  label: string;
  value: string;
};

type Entry = {
  id: number;
  role: string;
  company: string;
  location: string;
  period: string;
  isCurrent?: boolean;
  category: 'education' | 'sales' | 'operations' | 'military' | 'bridge';
  narrative: string;
  callout?: Callout;
  achievements?: Achievement[];
  tags: string[];
  coursework?: string[];
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const entries: Entry[] = [
  {
    id: 1,
    role: 'International Business Student',
    company: 'Lynn University',
    location: 'Boca Raton, FL',
    period: 'Aug 2025 – Present',
    isCurrent: true,
    category: 'education',
    narrative:
      'After 15+ years in the field, I made a deliberate decision to build a global academic framework around everything I had already learned through experience. I\'m deepening my knowledge of global market strategy, international trade, supply chain management, and cross-cultural leadership — applying the PMBOK framework to real-world project scenarios and preparing to compete in international business development roles.',
    callout: { label: 'Current GPA', value: '3.2' },
    coursework: [
      'Global Market Strategy',
      'Cross-Cultural Management',
      'International Trade',
      'Supply Chain Management',
      'Project Management (PMBOK 8th Ed.)',
      'International Finance',
      'Emerging Markets',
      'Ethical Decision-Making in Multinational Environments',
    ],
    tags: ['International Business', 'Global Strategy', 'PMBOK', 'Supply Chain', 'Emerging Markets', 'Cross-Cultural Leadership'],
  },
  {
    id: 2,
    role: 'Professional Driver',
    company: 'Knight Transportation',
    location: 'Charlotte, NC',
    period: 'Sep 2024 – Jul 2025',
    category: 'bridge',
    narrative:
      'An intentional reset between chapters — I took time to decompress, stay disciplined, and prepare for a full-time return to academia. Even here, I maintained a clean CDL record and upheld the same standards of reliability and accountability that have defined every role I\'ve held.',
    tags: ['Class A CDL', 'Logistics', 'Self-Accountability', 'ELD Compliance'],
  },
  {
    id: 3,
    role: 'Medicare Insurance Sales Agent',
    company: 'TTEC',
    location: 'Remote · West Palm Beach, FL',
    period: 'Sep 2022 – Aug 2024',
    category: 'sales',
    narrative:
      'Managed a high-volume consultative sales pipeline, consistently exceeding enrollment quotas across Medicare Advantage, Part D, and Supplement plans. What set me apart wasn\'t just hitting numbers — it was how I hit them. I built rapport before ever mentioning a plan, understood each client\'s full health and financial picture, and explained options in plain language.',
    callout: { label: 'Key differentiator', value: 'Low disenrollment rate — clients stayed on the plans I recommended, a direct measure of advice quality and trust.' },
    achievements: [
      'Consistently exceeded enrollment targets every period',
      'Maintained low disenrollment rate — clients stayed on recommended plans',
      'Served clients from diverse cultural, demographic, and socioeconomic backgrounds',
      'Navigated complex compliance requirements with zero violations',
    ],
    tags: ['Consultative Sales', 'Medicare Compliance', 'Client Retention', 'Needs Analysis', 'Remote Performance', 'Regulatory Adherence'],
  },
  {
    id: 4,
    role: 'Store Manager',
    company: 'Noir Armament',
    location: 'West Palm Beach, FL',
    period: 'Feb 2021 – Sep 2022',
    category: 'operations',
    narrative:
      'Took full ownership of a specialty retail business in one of the most regulated consumer industries in the country. Operating largely as a solo manager, I handled vendor procurement, inventory management, compliance, and customer acquisition — while developing my own ideas to generate traffic and grow the customer base. I didn\'t just manage the store; I built a community around it.',
    achievements: [
      'Grew customer base through self-initiated traffic and marketing ideas',
      'Built strong repeat clientele through relationship-first service',
      'Managed all vendor relationships and inventory procurement independently',
      'Maintained full compliance in a heavily regulated retail environment',
    ],
    tags: ['Business Development', 'Operations Management', 'Regulatory Compliance', 'Vendor Management', 'Relationship Retention', 'Entrepreneurial Initiative'],
  },
  {
    id: 5,
    role: 'Licensed Medicare Sales Agent',
    company: 'Teleperformance',
    location: 'Remote · West Palm Beach, FL',
    period: 'Aug 2020 – Jan 2021',
    category: 'sales',
    narrative:
      'Licensed across 49 U.S. states — an exceptional breadth of licensure reflecting both my commitment to the profession and my ability to operate across diverse markets simultaneously. In this remote, metrics-driven role, I built genuine trust over the phone in minutes with clients from varied cultural and socioeconomic backgrounds. A skill that translates directly to international sales and cross-border client engagement.',
    callout: { label: 'Standout credential', value: 'Licensed in 49 U.S. states — rare multi-market coverage across virtually every Medicare territory.' },
    achievements: [
      'Licensed in 49 states — rare multi-market coverage',
      'Consistently high conversion in a remote, self-accountable environment',
      'Rapidly adapted communication style to diverse client backgrounds',
      'Maintained strong performance in a high-volume, metrics-tracked setting',
    ],
    tags: ['Multi-State Licensed', 'Remote Sales', 'Rapid Rapport Building', 'Cross-Market Experience', 'Self-Accountability', 'Consultative Enrollment'],
  },
  {
    id: 6,
    role: 'Life Insurance & Financial Products Agent',
    company: 'WFG / Transamerica',
    location: 'Columbus, OH',
    period: 'Aug 2009 – Mar 2015',
    category: 'sales',
    narrative:
      'Built an independent book of business from zero — no warm leads, no hand-holding — through cold outreach, community engagement, and the kind of trust that takes years to earn. Over six years, I helped families make some of the most important financial decisions of their lives. I didn\'t just sell products; I became a trusted advisor, and I mentored newer agents on prospecting, compliance, and client communication.',
    achievements: [
      'Built a client book of 10–25 clients entirely from scratch through cold outreach',
      'Created a self-sustaining referral network that generated ongoing new business',
      'Advised families on life, disability, and annuity products with long-term financial goals in mind',
      'Mentored new agents on prospecting strategy and compliance best practices',
      'Sustained performance across a 6-year tenure — demonstrating consistency and commitment',
    ],
    tags: ['Financial Advisory', 'Book of Business', 'Referral Network', 'Client Stewardship', 'Mentorship', 'Long-Term Relationships', 'Entrepreneurial Sales'],
  },
  {
    id: 7,
    role: 'MRAP Electronic Systems Specialist',
    company: 'EMA/SCIS · Supporting SPAWAR',
    location: 'Joint Base Charleston, SC',
    period: 'Aug 2007 – Sep 2008',
    category: 'military',
    narrative:
      'This was the role that made the cost of failure real. As part of a joint military program spanning the U.S. Army, Marine Corps, and Air Force, I installed mission-critical communications and electronic countermeasure systems on MRAP vehicles — armor built to protect troops from IEDs in active combat zones. Every system I touched had to work. The precision this role demanded still shows up in every professional environment I enter.',
    achievements: [
      'Installed Blue Force Tracking (BFT), Talk Net communications, and electronic jamming/countermeasure systems',
      'Worked across joint U.S. military branches (Army, Marine Corps, Air Force)',
      'Operated with zero margin for error — mission-critical systems protecting soldiers\' lives',
      'Contributed to accelerating MRAP fielding to active combat zones overseas',
    ],
    tags: ['Mission-Critical Systems', 'Joint Military Operations', 'Multicultural Collaboration', 'Technical Precision', 'High-Stakes Execution', 'Electronic Systems Integration'],
  },
  {
    id: 8,
    role: 'Hydraulic Systems Mechanic',
    company: 'United States Air Force',
    location: 'Charleston AFB, SC',
    period: 'Aug 2004 – Jul 2007',
    category: 'military',
    narrative:
      'The Air Force gave me something no civilian job could: troubleshooting under real pressure, cross-functional teamwork across backgrounds that couldn\'t be more different, and the composure to stay focused when the stakes are high. I maintained 100% mission readiness on heavy equipment through disciplined adherence to technical orders and strict safety protocols. This was the foundation — discipline, precision, and a team-first mindset — that every chapter of my career has been built on.',
    achievements: [
      'Maintained 100% mission readiness on critical Air Force heavy equipment',
      'Developed rapid troubleshooting skills with zero margin for error',
      'Built natural cross-functional collaboration across diverse teams and backgrounds',
      'Established the foundational discipline and composure under pressure that defines my work ethic today',
    ],
    tags: ['U.S. Air Force', 'Mission Readiness', 'Zero-Defect Mindset', 'Cross-Functional Teams', 'Technical Discipline', 'Composure Under Pressure'],
  },
];

// ─── Category config ──────────────────────────────────────────────────────────

const CATEGORY = {
  education: {
    dot: 'bg-[#c9971c] ring-[#c9971c]/30',
    accent: 'border-l-[#c9971c]',
    label: 'Education',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
      </svg>
    ),
  },
  sales: {
    dot: 'bg-[#0c1e3c] ring-[#0c1e3c]/20',
    accent: 'border-l-[#0c1e3c]',
    label: 'Sales & Advisory',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
  operations: {
    dot: 'bg-[#7c3aad] ring-[#7c3aad]/20',
    accent: 'border-l-[#7c3aad]',
    label: 'Operations',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
        <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
      </svg>
    ),
  },
  military: {
    dot: 'bg-[#1a4d2e] ring-[#1a4d2e]/20',
    accent: 'border-l-[#1a4d2e]',
    label: 'Military',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
  },
  bridge: {
    dot: 'bg-gray-400 ring-gray-200',
    accent: 'border-l-gray-300',
    label: 'Transition',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
  },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function CategoryPill({ category }: { category: Entry['category'] }) {
  const cfg = CATEGORY[category];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-white px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-gray-500 shadow-sm">
      {cfg.icon}
      {cfg.label}
    </span>
  );
}

function TagList({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-full bg-[#f1ede5] px-3 py-1 text-[0.68rem] font-medium text-[#0c1e3c] border border-[#0c1e3c]/[0.08] transition-colors hover:bg-[#0c1e3c] hover:text-white"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

function Callout({ callout }: { callout: Callout }) {
  return (
    <div className="my-4 flex items-start gap-3 rounded-lg border border-[#c9971c]/25 bg-[#c9971c]/[0.06] px-4 py-3">
      <svg viewBox="0 0 24 24" fill="none" stroke="#c9971c" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 h-4 w-4 shrink-0">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
      <div>
        <span className="text-[0.65rem] font-bold uppercase tracking-widest text-[#c9971c]">
          {callout.label}
        </span>
        <p className="mt-0.5 text-[0.8rem] leading-relaxed text-[#0c1e3c]/80">
          {callout.value}
        </p>
      </div>
    </div>
  );
}

function AchievementList({ achievements }: { achievements: Achievement[] }) {
  return (
    <ul className="mt-3 space-y-2">
      {achievements.map((a) => (
        <li key={a} className="flex items-start gap-2.5 text-[0.8rem] leading-relaxed text-gray-600">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c9971c]" />
          {a}
        </li>
      ))}
    </ul>
  );
}

function CourseworkList({ coursework }: { coursework: string[] }) {
  return (
    <div className="mt-4">
      <p className="mb-2 text-[0.65rem] font-bold uppercase tracking-widest text-gray-400">
        Coursework
      </p>
      <div className="flex flex-wrap gap-1.5">
        {coursework.map((c) => (
          <span
            key={c}
            className="rounded-full border border-[#0c1e3c]/10 bg-[#0c1e3c]/[0.04] px-2.5 py-1 text-[0.65rem] font-medium text-[#0c1e3c]/70"
          >
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

function TimelineCard({ entry }: { entry: Entry }) {
  const [expanded, setExpanded] = useState(false);
  const cfg = CATEGORY[entry.category];
  const hasDetails = !!(entry.achievements?.length || entry.coursework?.length);

  return (
    <div
      className={`
        relative rounded-xl border border-black/[0.06] bg-white
        border-l-4 ${cfg.accent}
        shadow-[0_2px_20px_rgba(12,30,60,0.06)]
        transition-shadow duration-200 hover:shadow-[0_6px_32px_rgba(12,30,60,0.1)]
      `}
    >
      <div className="p-6">
        {/* Top row */}
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <CategoryPill category={entry.category} />
              {entry.isCurrent && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-wider text-emerald-600 ring-1 ring-emerald-200">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </span>
                  Current
                </span>
              )}
            </div>
            <h3 className="text-[1.05rem] font-bold leading-snug text-[#0c1e3c]">
              {entry.role}
            </h3>
            <p className="mt-0.5 text-[0.82rem] font-semibold text-gray-500">
              {entry.company}
              <span className="mx-1.5 text-gray-300">·</span>
              {entry.location}
            </p>
          </div>
          <span className="shrink-0 rounded-lg border border-black/[0.07] bg-[#f7f4ee] px-3 py-1.5 text-[0.72rem] font-semibold text-[#0c1e3c]/70">
            {entry.period}
          </span>
        </div>

        {/* Narrative */}
        <p className="text-[0.88rem] leading-[1.75] text-gray-600">
          {entry.narrative}
        </p>

        {/* Callout */}
        {entry.callout && <Callout callout={entry.callout} />}

        {/* Expandable section */}
        {hasDetails && (
          <>
            {expanded && (
              <div className="mt-2 border-t border-gray-100 pt-4">
                {entry.achievements && (
                  <>
                    <p className="mb-1 text-[0.65rem] font-bold uppercase tracking-widest text-gray-400">
                      Key Achievements
                    </p>
                    <AchievementList achievements={entry.achievements} />
                  </>
                )}
                {entry.coursework && (
                  <CourseworkList coursework={entry.coursework} />
                )}
              </div>
            )}
            <button
              onClick={() => setExpanded((v) => !v)}
              className="
                mt-4 flex items-center gap-1.5 text-[0.75rem] font-semibold text-[#0c1e3c]/50
                transition-colors hover:text-[#c9971c] focus-visible:outline-none
                focus-visible:text-[#c9971c]
              "
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`h-3.5 w-3.5 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
              >
                <polyline points="6 9 12 15 18 9"/>
              </svg>
              {expanded ? 'Hide details' : 'View achievements'}
            </button>
          </>
        )}

        {/* Tags */}
        <div className="mt-4 border-t border-gray-100 pt-4">
          <TagList tags={entry.tags} />
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function ExperienceTimeline() {
  return (
    <section className="bg-[#f7f4ee] py-20">
      <div className="mx-auto max-w-3xl px-6">

        {/* Header */}
        <div className="mb-14 text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-px w-6 bg-[#c9971c]" />
            <span className="text-[0.68rem] font-bold uppercase tracking-[0.15em] text-[#c9971c]">
              Experience
            </span>
            <span className="h-px w-6 bg-[#c9971c]" />
          </div>
          <h2 className="mb-3 font-['Playfair_Display',serif] text-4xl font-extrabold leading-tight tracking-tight text-[#0c1e3c]">
            20 Years Across <br className="sm:hidden" />Six Industries
          </h2>
          <p className="mx-auto max-w-lg text-[0.95rem] leading-relaxed text-gray-500">
            From the flight line at Charleston AFB to international business coursework at Lynn University — every chapter built on the last.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[18px] top-3 bottom-3 w-px bg-gradient-to-b from-[#c9971c] via-[#0c1e3c]/20 to-[#1a4d2e]" />

          <div className="space-y-8">
            {entries.map((entry) => {
              const cfg = CATEGORY[entry.category];
              return (
                <div key={entry.id} className="relative flex gap-6">
                  {/* Timeline node */}
                  <div className="relative z-10 mt-6 flex-shrink-0">
                    <div
                      className={`
                        h-[18px] w-[18px] rounded-full ring-4 ${cfg.dot}
                        ${entry.isCurrent ? 'ring-[#c9971c]/40 animate-pulse' : ''}
                      `}
                    />
                  </div>

                  {/* Card */}
                  <div className="flex-1 min-w-0">
                    <TimelineCard entry={entry} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Foundation callout */}
        <div className="mt-12 rounded-2xl bg-[#0c1e3c] px-8 py-7 text-center">
          <p className="mb-1 text-[0.65rem] font-bold uppercase tracking-[0.15em] text-[#c9971c]">
            The Foundation
          </p>
          <p className="text-[0.95rem] leading-relaxed text-white/70">
            Military service didn't just shape my work ethic — it defined how I operate under pressure, lead across cultures, and hold myself to standards that don't change based on who's watching.
          </p>
        </div>

      </div>
    </section>
  );
}
