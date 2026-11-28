import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { DOCTOR_PROFILE, SITE_META } from '../data/siteData';
import { Link } from '../context/RouterContext';
import TiltGlassCard from './TiltGlassCard';

export default function DoctorIntro() {
  return (
    <section className="doctor-section" id="expertise">
      <div
        className="ambient-orb"
        style={{
          width: '380px',
          height: '380px',
          background: 'rgba(69, 201, 255, 0.14)',
          top: '10%',
          right: '-120px',
        }}
        aria-hidden="true"
      />

      <div className="container">
        <div className="doctor-ref-panel glass-surface reflective-border reveal-up">
          {/* 3D Holographic Brain Silhouette Watermark on Right */}
          <div className="doctor-brain-bg" aria-hidden="true">
            <img
              src="/glowing-brain-3d.png"
              alt=""
              style={{ width: '280px', height: 'auto', opacity: 0.45, filter: 'drop-shadow(0 0 25px rgba(69, 201, 255, 0.5))' }}
            />
          </div>

          <div className="doctor-ref-grid">
            {/* Left Original Portrait Card */}
            <TiltGlassCard maxTilt={5} className="doctor-portrait-card">
              <div className="doctor-portrait-inner">
                <img
                  src={DOCTOR_PROFILE.portraitUrl}
                  alt={DOCTOR_PROFILE.portraitAlt}
                  width="380"
                  height="413"
                  loading="lazy"
                  className="doctor-portrait-photo"
                />
              </div>
            </TiltGlassCard>

            {/* Right Doctor Details */}
            <div style={{ position: 'relative', zIndex: 2 }}>
              <h2 className="section-heading" style={{ color: 'var(--navy)', marginBottom: '4px' }}>
                {DOCTOR_PROFILE.name}
              </h2>

              <div className="doctor-role-pill">
                <span>Psychiatrist (M.D. Psychiatry)</span>
              </div>

              <p className="doctor-bio-text">
                Dr. Manish Bajpayee is a senior consultant psychiatrist with over 25 years of experience in the diagnosis and treatment of various mental health conditions, including:
              </p>

              <ul className="doctor-checklist">
                {[
                  'Depression, Anxiety, and Mood Disorders',
                  'Schizophrenia and Psychosis',
                  'Addiction (Alcohol, Tobacco, and Drugs)',
                  'Sleep Disorders',
                  'Sexual and Relationship Concerns',
                ].map((item) => (
                  <li key={item} className="doctor-check-item">
                    <CheckCircle2 size={18} color="#0759D8" fill="#EAF3FF" style={{ flexShrink: 0 }} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div style={{ marginTop: '26px' }}>
                <Link to={SITE_META.aboutUrl} className="btn-primary" style={{ padding: '12px 28px', fontSize: '0.92rem' }}>
                  <span>Know More</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Preserved Regional Pune SEO Coverage */}
        <div className="glass-surface reflective-border seo-areas-panel reveal-up">
          <p
            style={{
              fontSize: '0.78rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.14em',
              color: 'var(--royal)',
              marginBottom: '8px',
            }}
          >
            Serving Patients Across Pune
          </p>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
            {DOCTOR_PROFILE.seoSummary}
          </p>
        </div>
      </div>
    </section>
  );
}
