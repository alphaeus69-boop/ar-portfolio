'use client';

import { useState, useEffect, useRef } from 'react';

// ─── Data ────────────────────────────────────────────────────────────────────

const featuredSkills = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M20 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/>
        <circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>
      </svg>
    ),
    title: 'Consultative Sales',
    description:
      '15+ years of needs-based selling across Medicare, life insurance, and financial products. Consistently exceeded enrollment targets via solution-based client engagement.',
    proficiency: 95,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    title: 'Financial Analysis',
    description:
      'Finance coursework at Wright State — financial modeling, valuation, and market analysis. Applied in WFG/Transamerica advisory role matching clients to long-term solutions.',
    proficiency: 80,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <rect x="1" y="3" width="15" height="13" rx="1"/>
        <path d="m16 8 5 3-5 3V8z"/><path d="M1 18h20"/>
      </svg>
    ),
    title: 'Supply Chain & Trade',
    description:
      'Coursework in Supply Chain Management and International Trade at Lynn University. Vendor/inventory management at Noir Armament. Class A CDL logistics accountability.',
    proficiency: 78,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: 'Regulatory Compliance',
    description:
      'Licensed Medicare agent across Advantage, Part D & Supplement plans. Firearms retail compliance. Strict military technical and operational standards adherence.',
    proficiency: 90,
  },
];

type Badge = { label: string; tooltip: string };
type Category = {
  name: string;
  color: string;
  badges: Badge[];
};

const skillCategories: Category[] = [
  {
    name: 'Sales & Business Development',
    color: '#c9971c',
    badges: [
      { label: 'Consultative / Solution-Based Selling', tooltip: '15+ years of needs-based selling across Medicare, life insurance, and financial products.' },
      { label: 'Client Portfolio Management', tooltip: 'Managed long-term client books at WFG/Transamerica and TTec Medicare.' },
      { label: 'Business Development & Market Expansion', tooltip: 'Expanded client base through referral networks and prospecting campaigns.' },
      { label: 'Prospecting & Referral Network Building', tooltip: 'Built referral networks from scratch across multiple industries.' },
      { label: 'High-Volume Sales Pipeline Management', tooltip: 'Managed high-volume enrollment pipelines during Medicare Annual Enrollment Periods.' },
      { label: 'Enrollment & Conversion Optimization', tooltip: 'Optimized enrollment conversion rates through consultative discovery methods.' },
      { label: 'Mentoring & Sales Training', tooltip: 'Trained and mentored junior agents on compliance and consultative sales techniques.' },
    ],
  },
  {
    name: 'International Business & Cross-Cultural',
    color: '#2563a8',
    badges: [
      { label: 'Cross-Cultural Communication', tooltip: 'Served diverse client bases across Medicare, firearms, and financial sectors with tailored communication.' },
      { label: 'Multicultural Client Management', tooltip: 'Built trust across demographics including seniors, veterans, and multicultural communities.' },
      { label: 'International Market Strategy', tooltip: 'International Market Strategy coursework — Lynn University.' },
      { label: 'Intercultural Business Communication', tooltip: 'Intercultural Business Communication — Lynn University coursework.' },
      { label: 'International Trade Principles', tooltip: 'International Trade Principles — Lynn University coursework.' },
      { label: 'Emerging Markets Awareness', tooltip: 'Studied emerging market dynamics as part of the Lynn University IB curriculum.' },
      { label: 'Multinational Team Collaboration', tooltip: 'Collaborated across military branches (Army, Marines, Air Force) at Joint Base Charleston SPAWAR.' },
    ],
  },
  {
    name: 'Finance & Advisory',
    color: '#1a7a52',
    badges: [
      { label: 'Financial Needs Analysis', tooltip: 'Conducted comprehensive needs analyses to match clients to appropriate financial products.' },
      { label: 'Financial Modeling & Valuation', tooltip: 'Financial modeling and valuation coursework at Wright State University.' },
      { label: 'Market Analysis', tooltip: 'Market analysis methods studied at Wright State, applied in advisory contexts.' },
      { label: 'Life, Disability & Annuity Advisory', tooltip: 'Advised clients on life, disability, and annuity products at WFG/Transamerica.' },
      { label: 'Cross-Border Deal Structuring', tooltip: 'Academic study of cross-border deal structuring and international finance.' },
      { label: 'Client Financial Goal Alignment', tooltip: 'Aligned client portfolios to long-term financial goals across multiple product types.' },
    ],
  },
  {
    name: 'Operations & Supply Chain',
    color: '#7c3aad',
    badges: [
      { label: 'Supply Chain Management', tooltip: 'Supply Chain Management coursework at Lynn University.' },
      { label: 'Vendor Relationship Management', tooltip: 'Managed vendor relationships and procurement at Noir Armament.' },
      { label: 'Inventory Procurement', tooltip: 'Oversaw inventory procurement and stock levels at Noir Armament retail.' },
      { label: 'Logistics & On-Time Delivery', tooltip: 'Class A CDL — long-haul and regional logistics, ELD compliance, on-time delivery.' },
      { label: 'Compliance Documentation', tooltip: 'Maintained compliance documentation across regulated industries including firearms and Medicare.' },
      { label: 'Operational Process Management', tooltip: 'Managed daily store operations, staffing, and process flows at Noir Armament.' },
    ],
  },
  {
    name: 'Project Management',
    color: '#c95c1c',
    badges: [
      { label: 'PMBOK Framework (8th Edition)', tooltip: 'Applying PMBOK 8th Edition frameworks through Lynn University project management coursework.' },
      { label: 'Project Planning & Execution', tooltip: 'Planned and executed projects from initiation through closeout.' },
      { label: 'Stakeholder Management', tooltip: 'Managed stakeholder expectations across military, retail, and insurance environments.' },
      { label: 'Risk Awareness & Mitigation', tooltip: 'Identified and mitigated operational and compliance risks across multiple roles.' },
      { label: 'Cross-Functional Team Coordination', tooltip: 'Coordinated cross-functional teams in military and retail operational environments.' },
    ],
  },
  {
    name: 'Compliance & Regulatory',
    color: '#b91c1c',
    badges: [
      { label: 'Medicare Advantage / Part D / Supplement', tooltip: 'Licensed Medicare agent specializing in Advantage, Part D, and Supplement plan compliance.' },
      { label: 'Insurance Licensing (Multi-state)', tooltip: 'Held active insurance licenses across multiple states for Medicare and life products.' },
      { label: 'Firearms Retail Regulatory Compliance', tooltip: 'Ensured strict ATF and state regulatory compliance as Store Manager at Noir Armament.' },
      { label: 'Military Technical Standards Adherence', tooltip: 'Adhered to USAF technical orders and safety protocols as Hydraulic Systems Mechanic.' },
      { label: 'Ethical Decision-Making (Multinational)', tooltip: 'Ethical Decision-Making in Multinational Environments — Lynn University coursework.' },
      { label: 'Risk-Based Compliance Frameworks', tooltip: 'Applied risk-based compliance frameworks across highly regulated industries.' },
    ],
  },
  {
    name: 'Leadership & Soft Skills',
    color: '#0e7490',
    badges: [
      { label: 'Critical Thinking & Problem Solving', tooltip: 'Applied structured problem-solving across insurance, logistics, and military environments.' },
      { label: 'Team & Cross-Functional Leadership', tooltip: 'Led cross-functional teams in retail and military contexts.' },
      { label: 'Self-Direction in Remote Environments', tooltip: 'Maintained high performance in fully remote insurance sales roles.' },
      { label: 'Adaptability Across Industries', tooltip: 'Successfully transitioned across six distinct industries over a 20-year career.' },
      { label: 'Operational Discipline (U.S. Air Force)', tooltip: 'U.S. Air Force — Hydraulic Systems Mechanic with Honorable Service.' },
      { label: 'Needs Discovery & Active Listening', tooltip: 'Used active listening and discovery techniques to uncover client needs in advisory roles.' },
      { label: 'Accountability Under Pressure', tooltip: 'Consistently delivered results under deadline and regulatory pressure.' },
    ],
  },
];

const certifications = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
      </svg>
    ),
    name: 'Licensed Medicare Insurance Agent',
    sub: 'Medicare Advantage · Part D · Supplement — Multi-state',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
      </svg>
    ),
    name: 'Licensed Life & Financial Products Agent',
    sub: 'WFG / Transamerica — Life, Disability & Annuity',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <rect x="1" y="3" width="15" height="13" rx="1"/><path d="m16 8 5 3-5 3V8z"/><path d="M1 18h20"/>
      </svg>
    ),
    name: 'Class A Commercial Driver\'s License (CDL)',
    sub: 'Long-haul & regional logistics · ELD Compliance',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    name: 'U.S. Air Force — Hydraulic Systems Mechanic',
    sub: 'Honorable Service · Heavy Equipment · Technical Orders',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
      </svg>
    ),
    name: 'PMBOK Guide 8th Edition',
    sub: 'Applied Framework — Lynn University, Project Management Concentration',
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function Tooltip({ text, children }: { text: string; children: React.ReactNode }) {
  const [visible, setVisible] = useState(false);

  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children}
      {visible && (
        <span
          role="tooltip"
          className="
            pointer-events-none absolute bottom-full left-1/2 z-50 mb-2
            w-52 -translate-x-1/2 rounded-lg bg-[#0c1e3c] px-3 py-2
            text-center text-[0.65rem] leading-relaxed text-white
            shadow-xl shadow-[#0c1e3c]/30
          "
        >
          {text}
          <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-[#0c1e3c]" />
        </span>
      )}
    </span>
  );
}

function ProficiencyBar({ value }: { value: number }) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Small delay so the animation is visible after mount
          setTimeout(() => setWidth(value), 120);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref}>
      <div className="mb-1.5 flex justify-between text-[0.65rem] font-semibold uppercase tracking-wide text-gray-400">
        <span>Proficiency</span>
        <span>{value}%</span>
      </div>
      <div className="h-[5px] overflow-hidden rounded-full bg-gray-100">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${width}%`,
            background: 'linear-gradient(90deg, #0c1e3c 0%, #c9971c 100%)',
          }}
        />
      </div>
    </div>
  );
}

function FeaturedCard({
  icon,
  title,
  description,
  proficiency,
}: (typeof featuredSkills)[number]) {
  return (
    <div className="group flex flex-col rounded-xl border border-[#0c1e3c]/[0.06] bg-white p-6 shadow-[0_4px_24px_rgba(12,30,60,0.07)] transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(12,30,60,0.12)]">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#0c1e3c] to-[#16305a] text-[#e2ad30]">
        {icon}
      </div>
      <h3 className="mb-2 text-[0.9rem] font-bold text-[#0c1e3c]">{title}</h3>
      <p className="mb-5 flex-1 text-[0.78rem] leading-relaxed text-gray-500">
        {description}
      </p>
      <ProficiencyBar value={proficiency} />
    </div>
  );
}

function BadgeGroup({ name, color, badges }: Category) {
  return (
    <div className="rounded-xl border border-[#0c1e3c]/[0.06] bg-white p-6 shadow-[0_2px_16px_rgba(12,30,60,0.05)]">
      <div className="mb-4 flex items-center gap-2 border-b border-[#f0ece4] pb-3">
        <span
          className="h-2 w-2 shrink-0 rounded-full"
          style={{ background: color }}
        />
        <span className="text-[0.7rem] font-bold uppercase tracking-widest text-[#0c1e3c]">
          {name}
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {badges.map((badge) => (
          <Tooltip key={badge.label} text={badge.tooltip}>
            <span
              tabIndex={0}
              className="
                cursor-default rounded-full border border-[#0c1e3c]/10 bg-[#f1ede5]
                px-3 py-1 text-[0.72rem] font-medium text-[#0c1e3c]
                outline-none ring-[#c9971c] transition-all duration-150
                hover:-translate-y-px hover:border-[#0c1e3c] hover:bg-[#0c1e3c] hover:text-white
                focus-visible:ring-2
              "
            >
              {badge.label}
            </span>
          </Tooltip>
        ))}
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function SkillsTab() {
  return (
    <section className="bg-[#f7f4ee] py-20">
      <div className="mx-auto max-w-6xl px-6">

        {/* Header */}
        <div className="mb-14 text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-px w-6 bg-[#c9971c]" />
            <span className="text-[0.68rem] font-bold uppercase tracking-[0.15em] text-[#c9971c]">
              Skills & Competencies
            </span>
            <span className="h-px w-6 bg-[#c9971c]" />
          </div>
          <h2 className="mb-3 text-4xl font-extrabold leading-tight tracking-tight text-[#0c1e3c]">
            A Versatile Toolkit<br />Built Across Industries
          </h2>
          <p className="mx-auto max-w-lg text-[0.95rem] leading-relaxed text-gray-500">
            15+ years of cross-sector experience in sales, finance, operations, compliance, and military technical service.
          </p>
        </div>

        {/* Featured skills */}
        <div className="mb-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredSkills.map((skill) => (
            <FeaturedCard key={skill.title} {...skill} />
          ))}
        </div>

        {/* Badge categories */}
        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillCategories.map((cat) => (
            <BadgeGroup key={cat.name} {...cat} />
          ))}
        </div>

        {/* Certifications */}
        <div className="rounded-2xl bg-[#0c1e3c] px-8 py-8">
          <p className="mb-6 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[#e2ad30]">
            Certifications & Licenses
          </p>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => (
              <div key={cert.name} className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#c9971c]/25 bg-[#c9971c]/15 text-[#e2ad30]">
                  {cert.icon}
                </div>
                <div>
                  <p className="text-[0.82rem] font-semibold leading-snug text-white">
                    {cert.name}
                  </p>
                  <p className="mt-0.5 text-[0.68rem] leading-relaxed text-white/45">
                    {cert.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
