import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  Copy,
  ExternalLink,
  Github,
  Globe,
  Layers,
  Mail,
  Sparkles,
} from 'lucide-react';
import { DEVELOPER_CONFIG, DeveloperSkill } from '../config/developer';
import { useGuzo } from '../hooks/useGuzoStore';

type SkillFilter = 'All' | DeveloperSkill['category'];

export function DeveloperPage() {
  const { t, notify } = useGuzo();
  const prefersReducedMotion = useReducedMotion();

  const [skillFilter, setSkillFilter] = useState<SkillFilter>('All');
  const [activeSkill, setActiveSkill] = useState<DeveloperSkill | null>(
    DEVELOPER_CONFIG.skills[4] ?? null
  );

  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const effectiveGithub = DEVELOPER_CONFIG.githubUrl.trim();
  const effectiveEmail = DEVELOPER_CONFIG.contactEmail;

  const filteredSkills = useMemo(() => {
    if (skillFilter === 'All') return DEVELOPER_CONFIG.skills;
    return DEVELOPER_CONFIG.skills.filter((s) => s.category === skillFilter);
  }, [skillFilter]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 7).toFixed(2)),
      rotateY: Number((x * 7).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(effectiveEmail);
      notify(effectiveEmail, undefined, 'success');
    } catch {
      notify(effectiveEmail, undefined, 'info');
    }
  };

  return (
    <div className="relative overflow-x-clip pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-gradient-to-b from-[#1A362B]/8 via-[#C25E3A]/5 to-transparent dark:from-[#1A362B]/30 dark:via-[#C25E3A]/8"
      />

      {/* Top Breadcrumb + Smooth Anchor Navigation */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#1C1E1C]/75 dark:text-[#F4EFE6]/75 hover:text-[#C25E3A] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.developer.backToApp}
        </Link>

        <nav aria-label="Developer showcase sections" className="flex flex-wrap items-center gap-5 text-xs font-medium">
          <button
            type="button"
            onClick={() => scrollToSection('dev-overview')}
            className="text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 hover:text-[#C25E3A] transition-colors whitespace-nowrap"
          >
            {t.developer.overview}
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('dev-expertise')}
            className="text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 hover:text-[#C25E3A] transition-colors whitespace-nowrap"
          >
            {t.developer.expertise}
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('dev-capabilities')}
            className="text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 hover:text-[#C25E3A] transition-colors whitespace-nowrap"
          >
            {t.developer.capabilities}
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('dev-connect')}
            className="text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 hover:text-[#C25E3A] transition-colors whitespace-nowrap"
          >
            {t.developer.connect}
          </button>
        </nav>
      </div>

      {/* HERO SHOWCASE SPLIT (No photo, preserving RAMODA TECHNOLOGIES 3D Studio Card) */}
      <section
        id="dev-overview"
        className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-2">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#C25E3A] dark:text-[#E59272]">
                <Code2 className="h-4 w-4" />
                <span>{DEVELOPER_CONFIG.brand}</span>
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#1C1E1C] dark:text-[#FAF7F2] [text-wrap:balance]">
                {DEVELOPER_CONFIG.name}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-[#1A362B] dark:text-[#D8E5DD]">
                {DEVELOPER_CONFIG.title}
              </p>
            </div>

            <div className="space-y-4 text-base text-[#1C1E1C]/80 dark:text-[#F4EFE6]/80 leading-relaxed max-w-2xl">
              <p>{DEVELOPER_CONFIG.introParagraphs[0]}</p>
              <p>{DEVELOPER_CONFIG.introParagraphs[1]}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={DEVELOPER_CONFIG.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#1A362B] px-5 py-3 text-sm font-medium text-[#FAF7F2] hover:bg-[#132820] dark:bg-[#C25E3A] dark:hover:bg-[#A94E2E] shadow-md hover:shadow-lg transition-all whitespace-nowrap shrink-0"
              >
                <Globe className="h-4 w-4" />
                <span>{t.developer.visitPortfolio}</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>

              {effectiveGithub && (
                <a
                  href={effectiveGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#1C1E1C]/18 dark:border-[#F4EFE6]/20 bg-white/80 dark:bg-[#18201B] px-5 py-3 text-sm font-medium hover:border-[#C25E3A] transition-colors whitespace-nowrap shrink-0"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>
              )}

              <a
                href={`mailto:${effectiveEmail}`}
                className="inline-flex items-center gap-2 rounded-2xl border border-[#1C1E1C]/18 dark:border-[#F4EFE6]/20 bg-white/80 dark:bg-[#18201B] px-5 py-3 text-sm font-medium hover:border-[#C25E3A] transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4 text-[#C25E3A]" />
                <span>{t.developer.contact}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Editorial 3D-Tilt RAMODA TECHNOLOGIES Studio Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div
              ref={cardRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={resetTilt}
              style={{ perspective: '1000px' }}
              className="relative w-full max-w-md"
            >
              <motion.div
                aria-hidden="true"
                animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-5 -left-5 h-28 w-28 rounded-3xl bg-[#C25E3A]/15 dark:bg-[#C25E3A]/20 blur-xs"
              />
              <motion.div
                aria-hidden="true"
                animate={prefersReducedMotion ? undefined : { y: [0, 8, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-6 -right-5 h-36 w-36 rounded-[2rem] bg-[#1A362B]/15 dark:bg-[#2F5B48]/30"
              />

              <motion.div
                animate={{
                  rotateX: tilt.rotateX,
                  rotateY: tilt.rotateY,
                }}
                transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                className="relative overflow-hidden rounded-[2rem] border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/15 bg-gradient-to-br from-[#1A362B] via-[#172F25] to-[#111613] p-8 text-[#FAF7F2] shadow-2xl flex flex-col justify-between min-h-[420px]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 360 420"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
                  fill="none"
                >
                  <circle cx="290" cy="70" r="120" stroke="#F4C4A8" strokeWidth="1" />
                  <circle cx="290" cy="70" r="85" stroke="#F4C4A8" strokeWidth="1" />
                  <circle cx="290" cy="70" r="50" stroke="#F4C4A8" strokeWidth="1" />
                  <path
                    d="M-20 340 Q 90 280 180 330 T 380 290"
                    stroke="#FAF7F2"
                    strokeWidth="1"
                  />
                  <path
                    d="M-20 375 Q 110 315 200 365 T 380 325"
                    stroke="#FAF7F2"
                    strokeWidth="1"
                  />
                </svg>

                <div className="relative z-10 flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] tracking-widest text-[#F4C4A8]">
                    {DEVELOPER_CONFIG.brand}
                  </span>
                  <Code2 className="h-5 w-5 text-[#F4C4A8]" />
                </div>

                <div className="relative z-10 my-10 flex flex-col items-start">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/20 bg-white/10 font-display text-3xl font-medium tracking-tight text-[#FAF7F2] shadow-inner">
                    ND
                  </div>
                  <h2 className="mt-6 font-display text-3xl font-medium tracking-tight text-[#FAF7F2]">
                    {DEVELOPER_CONFIG.name}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#FAF7F2]/80">{DEVELOPER_CONFIG.title}</p>
                </div>

                <div className="relative z-10 pt-5 border-t border-white/15 flex items-center justify-between gap-3 text-xs text-[#FAF7F2]/75">
                  <span>{t.developer.studioSub}</span>
                  <a
                    href={DEVELOPER_CONFIG.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#F4C4A8] hover:text-white transition-colors whitespace-nowrap"
                  >
                    {t.developer.personalPortfolio}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TECHNICAL EXPERTISE */}
      <section
        id="dev-expertise"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-24 pt-16 border-t border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-[#C25E3A] dark:text-[#E59272]">
              {t.developer.expertiseKicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight mt-1">
              {t.developer.expertiseHeading}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-[#F1EBE1] dark:bg-[#18201B] p-1 border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 self-start md:self-auto">
            {(['All', 'Frontend', 'Backend & Data', 'Cloud & Tooling'] as SkillFilter[]).map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSkillFilter(tab)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    skillFilter === tab
                      ? 'bg-[#1A362B] text-[#FAF7F2] dark:bg-[#C25E3A]'
                      : 'text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 hover:text-[#1C1E1C] dark:hover:text-[#F4EFE6]'
                  }`}
                >
                  {tab === 'All' ? t.discovery.all : tab}
                </button>
              )
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
          {filteredSkills.map((skill, idx) => {
            const isActive = activeSkill?.name === skill.name;
            return (
              <motion.button
                key={skill.name}
                type="button"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.25, delay: Math.min(idx * 0.025, 0.25) }}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                onClick={() => setActiveSkill(skill)}
                className={`group text-left rounded-2xl border p-4 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E3A] ${
                  isActive
                    ? 'border-[#C25E3A] bg-[#1A362B] text-[#FAF7F2] dark:bg-[#C25E3A] shadow-md'
                    : 'border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-white dark:bg-[#18201B] hover:border-[#C25E3A]/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive
                        ? 'text-[#F4C4A8] dark:text-white/80'
                        : 'text-[#1C1E1C]/50 dark:text-[#F4EFE6]/50'
                    }`}
                  >
                    {skill.category === 'Frontend'
                      ? 'UI'
                      : skill.category === 'Backend & Data'
                      ? 'API / DB'
                      : 'DEVOPS'}
                  </span>
                  <Layers
                    className={`h-3.5 w-3.5 ${
                      isActive ? 'text-[#F4C4A8] dark:text-white' : 'text-[#C25E3A]'
                    }`}
                  />
                </div>
                <p className="mt-3 font-display text-lg font-medium">{skill.name}</p>
              </motion.button>
            );
          })}
        </div>

        {activeSkill && (
          <div className="mt-6 rounded-2xl border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-[#F1EBE1]/60 dark:bg-[#18201B] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="text-xs font-mono text-[#C25E3A] dark:text-[#E59272]">
                {activeSkill.name} · {activeSkill.category}
              </p>
              <p className="text-sm text-[#1C1E1C]/80 dark:text-[#F4EFE6]/80 mt-0.5">
                {activeSkill.summary}
              </p>
            </div>
            <span className="text-xs text-[#1C1E1C]/55 dark:text-[#F4EFE6]/55 whitespace-nowrap">
              {t.developer.inspectHint}
            </span>
          </div>
        )}
      </section>

      {/* SELECTED DEVELOPMENT CAPABILITIES */}
      <section
        id="dev-capabilities"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-24 pt-16 border-t border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10"
      >
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-[#C25E3A] dark:text-[#E59272]">
            {t.developer.capabilitiesKicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight mt-1">
            {t.developer.capabilitiesHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DEVELOPER_CONFIG.capabilities.map((cap, idx) => (
            <motion.article
              key={cap.index}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: idx * 0.06 }}
              className="group rounded-3xl border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-white dark:bg-[#18201B] p-6 sm:p-8 hover:border-[#C25E3A]/60 transition-colors"
            >
              <p className="font-mono text-xs font-medium text-[#C25E3A] tabular-nums">
                {cap.index}
              </p>
              <h3 className="font-display text-2xl font-medium mt-2 group-hover:text-[#C25E3A] transition-colors">
                {cap.title}
              </h3>
              <p className="mt-3 text-sm text-[#1C1E1C]/75 dark:text-[#F4EFE6]/75 leading-relaxed">
                {cap.description}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* CONNECT CALLOUT */}
      <section id="dev-connect" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#1A362B] text-[#FAF7F2] px-6 py-12 sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#C25E3A]/25 blur-2xl"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl space-y-3">
              <p className="inline-flex items-center gap-2 text-xs font-medium text-[#F4C4A8]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{DEVELOPER_CONFIG.brand}</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight [text-wrap:balance]">
                {t.developer.collaborateWith} {DEVELOPER_CONFIG.name}
              </h2>
              <p className="text-sm text-[#FAF7F2]/80 leading-relaxed">
                {t.developer.collaborateBody}
              </p>
              <p className="text-xs font-mono text-[#F4C4A8] flex flex-wrap items-center gap-x-3 gap-y-1 pt-1">
                <a href={`mailto:${effectiveEmail}`} className="hover:underline">
                  {effectiveEmail}
                </a>
                <span aria-hidden="true">·</span>
                <a href="tel:+251993253633" className="hover:underline tabular-nums">
                  +251 993 253 633
                </a>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={DEVELOPER_CONFIG.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#C25E3A] hover:bg-[#A94E2E] px-5 py-3 text-sm font-medium text-white transition-colors whitespace-nowrap"
              >
                <Globe className="h-4 w-4" />
                <span>{t.developer.personalPortfolio}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              {effectiveGithub && (
                <a
                  href={effectiveGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 hover:bg-white/15 px-5 py-3 text-sm font-medium text-white transition-colors whitespace-nowrap"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              )}

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 hover:bg-white/15 px-5 py-3 text-sm font-medium text-white transition-colors whitespace-nowrap"
              >
                <Copy className="h-4 w-4" />
                <span>{t.developer.copyEmail}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
