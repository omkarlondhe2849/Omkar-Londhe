import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { LayoutGroup, motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  profile,
  projects,
  projectCategories,
  skillCategories,
  experience,
  education,
  achievements,
  certifications,
  contact,
} from '../../data/portfolio';
import { prefersReducedMotion, scrollToSection } from '../../utils/lenisStore';
import { MagneticHalo } from '../MagneticHalo';
import { ProjectModal } from '../ProjectModal';
import {
  IconArrowRight,
  IconArrowUp,
  IconAward,
  IconBriefcase,
  IconCheck,
  IconCloud,
  IconCode,
  IconCopy,
  IconCpu,
  IconExternal,
  IconGamepad,
  IconGitHub,
  IconGraduation,
  IconLayers,
  IconLinkedIn,
  IconMail,
  IconPhone,
  IconWrench,
} from '../Icons';
import './Overlay.css';

/* ═══════════ STATIC CONSTANTS (no per-render allocations) ═══════════ */
const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

const CONTACT_ITEMS = [
  {
    id: 'email',
    href: `mailto:${contact.email}`,
    value: contact.email,
    main: contact.email,
    detail: 'Primary email',
    icon: 'mail',
    copyable: true,
    ext: false,
  },
  {
    id: 'college-email',
    href: `mailto:${contact.collegeEmail}`,
    value: contact.collegeEmail,
    main: contact.collegeEmail,
    detail: 'College email',
    icon: 'graduation',
    copyable: true,
    ext: false,
  },
  {
    id: 'phone',
    href: `tel:${contact.phone.replace(/\s+/g, '')}`,
    value: contact.phone,
    main: contact.phone,
    detail: 'Phone',
    icon: 'phone',
    copyable: true,
    ext: false,
  },
  {
    id: 'linkedin',
    href: contact.linkedin,
    main: 'LinkedIn Profile',
    detail: 'Connect professionally',
    icon: 'linkedin',
    copyable: false,
    ext: true,
  },
  {
    id: 'github',
    href: contact.github,
    main: 'GitHub',
    detail: 'Projects & source code',
    icon: 'github',
    copyable: false,
    ext: true,
  },
];

const SECTION_IDS = NAV_ITEMS.map((n) => n.id);
const CURRENT_YEAR = new Date().getFullYear();
const VERTEX_PROJECT = projects.find((p) => p.id === 'project-4');

const ICON_MAP = {
  award: IconAward,
  book: IconLayers,
  briefcase: IconBriefcase,
  cloud: IconCloud,
  code: IconCode,
  cpu: IconCpu,
  gamepad: IconGamepad,
  github: IconGitHub,
  graduation: IconGraduation,
  layers: IconLayers,
  linkedin: IconLinkedIn,
  mail: IconMail,
  phone: IconPhone,
  wrench: IconWrench,
};

const renderIcon = (key, props) => {
  const Comp = ICON_MAP[key] || IconCode;
  return <Comp {...props} />;
};

/* ═══════════ ANIMATION VARIANTS ═══════════ */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

/* ═══════════ SECTION WRAPPER ═══════════ */
const AnimatedSection = ({ children, id, headingId, className = '' }) => (
  <motion.section
    id={id}
    aria-labelledby={headingId}
    className={`portfolio-section ${className}`}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 'some', margin: '0px 0px -40px 0px' }}
    variants={stagger}
  >
    {children}
  </motion.section>
);

const SectionHeader = ({ label, title, id }) => (
  <div className="section-header">
    <motion.span variants={fadeUp} className="section-label">{label}</motion.span>
    <motion.h2 id={id} variants={fadeUp} className="section-title">{title}</motion.h2>
  </div>
);

/* ═══════════ SKILL ICON WITH FALLBACK ═══════════ */
const SkillIcon = memo(({ icon, fallback }) => {
  const [failed, setFailed] = useState(false);

  if (!icon || failed) {
    return (
      <span className="sp-fallback" aria-hidden="true">
        {fallback}
      </span>
    );
  }

  return (
    <span className="sp-icon-badge" aria-hidden="true">
      <img
        src={icon}
        alt=""
        width={18}
        height={18}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
      />
    </span>
  );
});
SkillIcon.displayName = 'SkillIcon';

/* ═══════════ INTERACTIVE BENTO CARD (no preserve-3d fight) ═══════════ */
const SkillBentoCard = memo(({ cat, index }) => {
  const rectRef = useRef(null);
  const canTiltRef = useRef(false);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const mx = useSpring(x, { stiffness: 280, damping: 28 });
  const my = useSpring(y, { stiffness: 280, damping: 28 });
  const rotateX = useTransform(my, [0, 1], ['4deg', '-4deg']);
  const rotateY = useTransform(mx, [0, 1], ['-4deg', '4deg']);
  const spotlight = useMotionTemplate`radial-gradient(240px circle at calc(${mx} * 100%) calc(${my} * 100%), rgba(${cat.rgb}, 0.14) 0%, transparent 70%)`;

  useEffect(() => {
    canTiltRef.current =
      !prefersReducedMotion() && (window.matchMedia?.('(pointer: fine)').matches ?? false);
  }, []);

  const handleEnter = (e) => {
    if (!canTiltRef.current) return;
    rectRef.current = e.currentTarget.getBoundingClientRect();
  };

  const handleMove = (e) => {
    if (!canTiltRef.current) return;
    const rect = rectRef.current || e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    rectRef.current = null;
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      variants={fadeUp}
      className={`bento-wrapper bento-${index}`}
      onMouseEnter={handleEnter}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <motion.div
        className="skill-group glass-panel"
        style={{ '--cat-color': cat.color, '--cat-rgb': cat.rgb, rotateX, rotateY }}
      >
        <motion.div className="bento-spotlight" style={{ background: spotlight }} aria-hidden="true" />
        <div className="bento-content">
          <div className="skill-group-header">
            <span className="sg-icon" aria-hidden="true">{renderIcon(cat.icon, { width: 20, height: 20 })}</span>
            <h3 className="sg-name">{cat.category}</h3>
          </div>
          <ul className="skill-pills">
            {cat.skills.map((skill) => (
              <li key={skill.name} className="skill-pill">
                <SkillIcon icon={skill.icon} fallback={skill.fallback} />
                <span className="sp-name">{skill.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );
});
SkillBentoCard.displayName = 'SkillBentoCard';

/* ═══════════ MAIN OVERLAY ═══════════ */
export const Overlay = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [isDesktopNav, setIsDesktopNav] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 901px)').matches : true
  );
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [toast, setToast] = useState('');

  const navRef = useRef(null);
  const toggleBtnRef = useRef(null);
  const copyTimerRef = useRef(0);

  // Sync desktop vs mobile nav breakpoint (and close drawer when expanding)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 901px)');
    const onChange = (e) => {
      setIsDesktopNav(e.matches);
      if (e.matches) setMobileNavOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Close mobile nav on Escape or outside click/tap
  useEffect(() => {
    if (!mobileNavOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileNavOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    const onPointerDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMobileNavOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [mobileNavOpen]);

  // Single IntersectionObserver using threshold: 0 + narrow band (works on ALL section heights!)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { threshold: 0, rootMargin: '-38% 0px -55% 0px' }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // Edge guard: highlight top/bottom sections reliably
    const onScroll = () => {
      if (window.scrollY < 40) {
        setActiveSection('hero');
      } else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection('contact');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => () => clearTimeout(copyTimerRef.current), []);

  const handleNavClick = useCallback((e, id) => {
    e.preventDefault();
    setActiveSection(id);
    setMobileNavOpen(false);
    scrollToSection(id);
  }, []);

  const handleCopy = useCallback(async (item) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(item.value);
      } else {
        const ta = document.createElement('textarea');
        ta.value = item.value;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopiedId(item.id);
      setToast(`Copied ${item.detail.toLowerCase()}: ${item.value}`);
      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedId(null);
        setToast('');
      }, 2400);
    } catch {
      setToast(`Could not copy automatically — please select ${item.value}`);
      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setToast(''), 2800);
    }
  }, []);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <>
      <MagneticHalo />

      <a href="#main-content" className="skip-link" onClick={(e) => handleNavClick(e, 'hero')}>
        Skip to main content
      </a>

      {/* ═══════════ HEADER & NAVIGATION ═══════════ */}
      <header className="site-header">
        <LayoutGroup id="primary-nav">
          <nav
            ref={navRef}
            className={`expert-nav ${mobileNavOpen ? 'nav-open' : ''}`}
            aria-label="Primary navigation"
          >
            <a
              href="#hero"
              className="nav-logo"
              onClick={(e) => handleNavClick(e, 'hero')}
            >
              {profile.name}
            </a>

            <button
              ref={toggleBtnRef}
              type="button"
              className="nav-toggle"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-expanded={mobileNavOpen}
              aria-controls="primary-nav-menu"
              aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              <span className={`hamburger ${mobileNavOpen ? 'open' : ''}`} aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>

            <div id="primary-nav-menu" className={`nav-collapse ${mobileNavOpen ? 'show' : ''}`}>
              <div className="nav-pill">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`nav-item ${isActive ? 'active' : ''}`}
                    >
                      {isActive && isDesktopNav && (
                        <motion.span
                          layoutId="nav-pill-bg"
                          className="nav-pill-bg"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          aria-hidden="true"
                        />
                      )}
                      {isActive && !isDesktopNav && <span className="nav-pill-bg" aria-hidden="true" />}
                      <span className="nav-label">{item.label}</span>
                    </a>
                  );
                })}
              </div>

              <div className="nav-right">
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-ext-link"
                >
                  GitHub <IconExternal width={13} height={13} />
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </div>
            </div>
          </nav>
        </LayoutGroup>
      </header>

      {/* ═══════════ MAIN CONTENT ═══════════ */}
      <main id="main-content" className="overlay-wrapper">
        {/* ═══════════ HERO ═══════════ */}
        <motion.section
          id="hero"
          aria-labelledby="hero-heading"
          className="hero-section"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          <div className="hero-grid">
            <div className="hero-content">
              <motion.div variants={fadeUp} className="hero-eyebrow">{profile.title}</motion.div>
              <motion.h1 id="hero-heading" variants={fadeUp} className="hero-name">
                {profile.firstName}
                <br />
                <span className="hero-gradient">{profile.lastName}</span>
              </motion.h1>
              <motion.p variants={fadeUp} className="hero-tagline">{profile.tagline}</motion.p>
              <motion.p variants={fadeUp} className="hero-meta">
                <span>{profile.location}</span>
                <span aria-hidden="true">·</span>
                <span>{profile.availability}</span>
              </motion.p>
              <motion.div variants={fadeUp} className="hero-cta">
                <a
                  href="#projects"
                  className="btn-primary"
                  onClick={(e) => handleNavClick(e, 'projects')}
                >
                  Explore Projects <IconArrowRight width={16} height={16} />
                </a>
                {VERTEX_PROJECT?.liveUrl && (
                  <a
                    href={VERTEX_PROJECT.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-play"
                    aria-label="Play Vertex platformer game in browser (opens in new tab)"
                  >
                    <IconGamepad width={17} height={17} /> Play Vertex
                    <IconExternal width={14} height={14} />
                  </a>
                )}
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  <IconGitHub width={16} height={16} /> GitHub
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  <IconLinkedIn width={16} height={16} /> LinkedIn
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
                {profile.resumeUrl && (
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    Resume <IconExternal width={15} height={15} />
                  </a>
                )}
              </motion.div>
              <motion.div variants={fadeUp} className="scroll-indicator" aria-hidden="true">
                <div className="scroll-indicator-line" />
                <span>Scroll to explore</span>
              </motion.div>
            </div>

            {profile.photo && (
              <motion.div variants={fadeUp} className="hero-portrait-wrap">
                <div className="hero-portrait-frame">
                  <img
                    src={profile.photo}
                    alt={profile.photoAlt || profile.name}
                    width={340}
                    height={340}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="hero-portrait-img"
                  />
                </div>
              </motion.div>
            )}
          </div>
        </motion.section>

        {/* ═══════════ PROJECTS ═══════════ */}
        <AnimatedSection id="projects" headingId="projects-heading">
          <SectionHeader label="Featured Work" title="Projects" id="projects-heading" />

          <motion.div variants={fadeUp} className="filter-bar" role="group" aria-label="Filter projects by category">
            {projectCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`filter-chip ${active ? 'active' : ''}`}
                >
                  {category}
                </button>
              );
            })}
          </motion.div>

          <div className="projects-grid">
            {filteredProjects.map((proj) => (
              <motion.article
                key={proj.id}
                layout="position"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="project-card glass-panel"
                style={{ '--proj-color': proj.color, '--proj-rgb': proj.rgb, '--proj-gradient': proj.gradient }}
              >
                {proj.image && (
                  <button
                    type="button"
                    className="proj-thumb-btn"
                    onClick={() => setActiveProject(proj)}
                    aria-label={`Open ${proj.title} preview and case study`}
                  >
                    <img
                      src={proj.image}
                      alt={proj.imageAlt || `${proj.title} screenshot`}
                      width={1200}
                      height={655}
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                )}

                <div className="proj-header">
                  <div className="proj-dot" aria-hidden="true" />
                  <div className="proj-heading-group">
                    <h3 className="proj-title">
                      <button
                        type="button"
                        className="proj-title-btn"
                        onClick={() => setActiveProject(proj)}
                      >
                        {proj.title}
                      </button>
                    </h3>
                    <div className="proj-subtitle">{proj.subtitle}</div>
                  </div>
                </div>

                <div className="proj-meta">
                  <span className="proj-date">{proj.category} · {proj.date}</span>
                  <div className="proj-meta-links">
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="proj-live"
                        aria-label={`${proj.liveLabel || 'Play live'} — ${proj.title} (opens in new tab)`}
                      >
                        <IconGamepad width={13} height={13} />
                        <span>{proj.liveLabel || 'Live Demo'}</span>
                      </a>
                    )}
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="proj-github"
                      aria-label={`${proj.linkLabel} for ${proj.title} on GitHub (opens in new tab)`}
                    >
                      <IconExternal width={13} height={13} />
                      <span>{proj.isProfileFallback ? 'GitHub' : 'Repo'}</span>
                    </a>
                  </div>
                </div>

                <p className="proj-desc">{proj.description}</p>

                <ul className="proj-highlights">
                  {proj.highlights.map((h) => (
                    <li key={h}>
                      <span className="hl-dot" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="proj-stack">
                  {proj.tech.map((t) => (
                    <span key={t} className="proj-chip">{t}</span>
                  ))}
                </div>

                <button
                  type="button"
                  className="proj-details-btn"
                  onClick={() => setActiveProject(proj)}
                >
                  View details <IconArrowRight width={14} height={14} />
                </button>
              </motion.article>
            ))}
          </div>
        </AnimatedSection>

        <div className="section-divider" aria-hidden="true" />

        {/* ═══════════ SKILLS ═══════════ */}
        <AnimatedSection id="skills" headingId="skills-heading">
          <SectionHeader label="Technical Arsenal" title="Skills" id="skills-heading" />
          <div className="skills-mosaic">
            {skillCategories.map((cat, i) => (
              <SkillBentoCard key={cat.category} cat={cat} index={i} />
            ))}
          </div>
        </AnimatedSection>

        <div className="section-divider" aria-hidden="true" />

        {/* ═══════════ EDUCATION ═══════════ */}
        <AnimatedSection id="education" headingId="education-heading">
          <SectionHeader label="Academic Journey" title="Education" id="education-heading" />
          <div className="timeline-grid">
            {education.map((edu) => (
              <motion.article key={edu.id} className="timeline-card glass-panel" variants={fadeUp}>
                <div className="tl-icon-wrap" aria-hidden="true">
                  {renderIcon(edu.icon, { width: 22, height: 22 })}
                </div>
                <div className="tl-year">{edu.duration}</div>
                <h3 className="tl-degree">{edu.degree}</h3>
                <div className="tl-institution">{edu.institution}</div>
                <div className="tl-location">{edu.location}</div>
                {edu.score && <div className="tl-score">{edu.score}</div>}
              </motion.article>
            ))}
          </div>
        </AnimatedSection>

        <div className="section-divider" aria-hidden="true" />

        {/* ═══════════ MILESTONES ═══════════ */}
        <AnimatedSection id="milestones" headingId="milestones-heading">
          <SectionHeader label="Key Highlights" title="Milestones" id="milestones-heading" />
          <div className="achievements-grid">
            {achievements.map((ach) => (
              <motion.article
                key={ach.id}
                className="ach-card glass-panel"
                style={{ '--ach-color': ach.color }}
                variants={fadeUp}
              >
                <div className="ach-top">
                  <span className="ach-icon-wrap" aria-hidden="true">
                    <IconAward width={24} height={24} />
                  </span>
                  <div className="ach-text">
                    <h3 className="ach-metric">{ach.metric}</h3>
                    <span className="ach-label">{ach.label}</span>
                  </div>
                </div>
                <p className="ach-desc">{ach.description}</p>
              </motion.article>
            ))}
          </div>
        </AnimatedSection>

        <div className="section-divider" aria-hidden="true" />

        {/* ═══════════ EXPERIENCE ═══════════ */}
        <AnimatedSection id="experience" headingId="experience-heading">
          <SectionHeader label="Professional Journey" title="Experience" id="experience-heading" />
          <div className="experience-grid">
            {experience.map((exp) => (
              <motion.article key={exp.id} className="exp-card glass-panel" variants={fadeUp}>
                <div className="exp-icon-wrap">
                  <span className="exp-icon-badge" aria-hidden="true">
                    {renderIcon(exp.icon, { width: 20, height: 20 })}
                  </span>
                  <span className="lead-date">{exp.duration}</span>
                </div>
                <h3 className="lead-role">{exp.role}</h3>
                <div className="lead-org">{exp.company}</div>
                <p className="lead-desc">{exp.description}</p>
                <ul className="lead-highlights">
                  {exp.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </AnimatedSection>

        <div className="section-divider" aria-hidden="true" />

        {/* ═══════════ CERTIFICATIONS ═══════════ */}
        <AnimatedSection id="certifications" headingId="certifications-heading">
          <SectionHeader label="Licenses & Credentials" title="Certifications" id="certifications-heading" />
          <div className="cert-grid">
            {certifications.map((cert) => (
              <motion.article
                key={cert.id}
                className="cert-card glass-panel"
                style={{ '--cert-color': cert.color }}
                variants={fadeUp}
              >
                <span className="cert-icon-wrap" aria-hidden="true">
                  <IconAward width={24} height={24} />
                </span>
                <h3 className="cert-title">{cert.title}</h3>
                <div className="cert-issuer">{cert.issuer}</div>
                {cert.note && <p className="cert-note">{cert.note}</p>}
                <div className="cert-date">{cert.date}</div>
                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-verify-link"
                  >
                    Verify credential <IconExternal width={13} height={13} />
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                )}
              </motion.article>
            ))}
          </div>
        </AnimatedSection>

        <div className="section-divider" aria-hidden="true" />

        {/* ═══════════ CONTACT ═══════════ */}
        <AnimatedSection id="contact" headingId="contact-heading" className="contact-section">
          <motion.div className="contact-card glass-panel" variants={fadeUp}>
            <span className="section-label">Get In Touch</span>
            <h2 id="contact-heading" className="section-title contact-title">Let's Connect</h2>
            <p className="contact-sub">
              {profile.location} · {profile.availability}. Reach out for internships, full-time roles, or technical collaborations.
            </p>
            <div className="contact-links">
              {CONTACT_ITEMS.map((c) => {
                const isCopied = copiedId === c.id;
                return (
                  <div key={c.id} className="c-row">
                    <a
                      href={c.href}
                      target={c.ext ? '_blank' : undefined}
                      rel={c.ext ? 'noopener noreferrer' : undefined}
                      className="c-link"
                    >
                      <span className="c-icon" aria-hidden="true">
                        {renderIcon(c.icon, { width: 19, height: 19 })}
                      </span>
                      <div className="c-body">
                        <span className="c-main">{c.main}</span>
                        <span className="c-detail">
                          {c.detail}
                          {c.ext && <span className="sr-only"> (opens in new tab)</span>}
                        </span>
                      </div>
                      {c.ext && (
                        <span className="c-ext-icon" aria-hidden="true">
                          <IconExternal width={15} height={15} />
                        </span>
                      )}
                    </a>
                    {c.copyable && (
                      <button
                        type="button"
                        className={`c-copy-btn ${isCopied ? 'copied' : ''}`}
                        onClick={() => handleCopy(c)}
                        aria-label={`Copy ${c.detail}: ${c.value}`}
                      >
                        {isCopied ? <IconCheck width={16} height={16} /> : <IconCopy width={16} height={16} />}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        </AnimatedSection>
      </main>

      {/* ═══════════ FOOTER (outside <main> for valid contentinfo landmark) ═══════════ */}
      <footer className="portfolio-footer">
        <div className="footer-inner">
          <p className="footer-copy">
            © {CURRENT_YEAR} {profile.name}. Built with React, Vite & Framer Motion.
          </p>
          <div className="footer-actions">
            <a href="#projects" onClick={(e) => handleNavClick(e, 'projects')}>Projects</a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <button
              type="button"
              className="back-to-top"
              onClick={(e) => handleNavClick(e, 'hero')}
              aria-label="Back to top"
            >
              <IconArrowUp width={15} height={15} />
              <span>Top</span>
            </button>
          </div>
        </div>
      </footer>

      {/* ═══════════ PROJECT DETAILS MODAL ═══════════ */}
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />

      {/* ═══════════ LIVE TOAST REGION ═══════════ */}
      <div className="toast-region" role="status" aria-live="polite" aria-atomic="true">
        {toast && <div className="toast-pill">{toast}</div>}
      </div>
    </>
  );
};
