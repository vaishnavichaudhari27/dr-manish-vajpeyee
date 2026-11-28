import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  Brain,
  CalendarCheck,
  Phone,
  ShieldCheck,
  Stethoscope,
  UserCheck,
} from 'lucide-react';
import { DOCTOR_PROFILE, HERO_SLIDES, HERO_STATS, SITE_META } from '../data/siteData';
import { Link } from '../context/RouterContext';
import TiltGlassCard from './TiltGlassCard';

function StatIcon({ type }) {
  switch (type) {
    case 'award':
      return <Award size={22} color="#45C9FF" aria-hidden="true" />;
    case 'user':
      return <UserCheck size={22} color="#45C9FF" aria-hidden="true" />;
    case 'brain':
      return <Brain size={22} color="#45C9FF" aria-hidden="true" />;
    default:
      return <ShieldCheck size={22} color="#45C9FF" aria-hidden="true" />;
  }
}

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);

    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section className="hero-section" id="home">
      {/* Ambient Background Glows */}
      <div
        className="ambient-orb hero-orb-1"
        style={{
          width: '480px',
          height: '480px',
          background: 'rgba(7, 89, 216, 0.35)',
          top: '-120px',
          right: '-80px',
        }}
        aria-hidden="true"
      />
      <div
        className="ambient-orb hero-orb-2"
        style={{
          width: '380px',
          height: '380px',
          background: 'rgba(69, 201, 255, 0.16)',
          bottom: '-60px',
          left: '-90px',
        }}
        aria-hidden="true"
      />

      {/* Subtle Background Slide Texture */}
      <img
        src={currentSlide.image}
        alt={currentSlide.alt}
        className="hero-bg-photo"
        loading="eager"
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="hero-grid">
          {/* Left Editorial Column */}
          <div>
            <div className="hero-reveal hero-pill-badge">
              <Stethoscope size={15} color="#45C9FF" aria-hidden="true" />
              <span>DR. MANISH BAJPAYEE</span>
            </div>

            <h1 className="hero-reveal hero-title">
              Supporting You in Every Step Toward{' '}
              <span className="hero-title-accent">
                Healing
                <svg
                  className="hero-title-swoosh"
                  viewBox="0 0 220 18"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 13C58 4 148 2 216 11"
                    stroke="url(#swooshGrad)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="swooshGrad" x1="0" y1="0" x2="220" y2="0" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#45C9FF" />
                      <stop offset="1" stopColor="#0759D8" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h1>

            <p className="hero-reveal hero-quote">{currentSlide.subtitle}</p>

            <div className="hero-reveal hero-cta-row">
              <Link to={SITE_META.contactUrl} className="btn-sky">
                <CalendarCheck size={17} aria-hidden="true" />
                <span>Make An Appointment</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <a href={SITE_META.primaryPhoneHref} className="btn-glass">
                <Phone size={16} color="#45C9FF" aria-hidden="true" />
                <span>{SITE_META.primaryPhoneDisplay}</span>
              </a>
            </div>

            <div
              className="hero-reveal hero-slide-switcher"
              role="tablist"
              aria-label="Hero message slides"
            >
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  className={`hero-slide-btn ${idx === activeIndex ? 'is-active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Right 3D Portrait & Neural Backdrop Stage */}
          <div className="hero-visual-stage hero-parallax">
            {/* 3D Glowing Neural Rings Asset */}
            <img
              src="/glowing-neural-ring.png"
              alt=""
              className="hero-neural-ring-asset"
              aria-hidden="true"
            />

            {/* 3D Holographic Brain Asset */}
            <img
              src="/glowing-brain-3d.png"
              alt="3D Holographic Neural Brain"
              className="hero-3d-brain-asset"
              aria-hidden="true"
            />

            <div style={{ position: 'relative', width: '100%', maxWidth: '380px', zIndex: 3 }}>
              {/* 3D Tilt Portrait Frame (Original Doctor Photo Preserved) */}
              <TiltGlassCard dark maxTilt={8} className="hero-portrait-frame">
                <img
                  src={DOCTOR_PROFILE.portraitUrl}
                  alt={DOCTOR_PROFILE.portraitAlt}
                  className="hero-portrait-img"
                  width="380"
                  height="413"
                  loading="eager"
                />
              </TiltGlassCard>
            </div>
          </div>
        </div>

        {/* Bottom Glass Stats Bar */}
        <div className="hero-reveal hero-stats-bar glass-surface-dark reflective-border">
          {HERO_STATS.map((stat) => (
            <div key={stat.id} className="hero-stat-item">
              <div className="hero-stat-icon">
                <StatIcon type={stat.icon} />
              </div>
              <div>
                <p className="hero-stat-title">{stat.title}</p>
                <p className="hero-stat-sub">{stat.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
