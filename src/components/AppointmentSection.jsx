import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { APPOINTMENT_DATA } from '../data/siteData';
import { Link } from '../context/RouterContext';
import TiltGlassCard from './TiltGlassCard';

export default function AppointmentSection() {
  return (
    <section className="appointment-section" id="contact">
      <div className="container">
        <div className="touch-map-grid reveal-up">
          {/* Left Get in Touch Card */}
          <TiltGlassCard className="touch-info-card glass-surface reflective-border" maxTilt={4}>
            <h2 className="section-heading" style={{ fontSize: 'clamp(1.9rem, 3vw, 2.5rem)' }}>
              {APPOINTMENT_DATA.clinicTitle}
            </h2>

            <div className="touch-info-list">
              <div className="touch-info-item">
                <div className="touch-icon-badge" aria-hidden="true">
                  <MapPin size={18} color="#FFFFFF" />
                </div>
                <p className="touch-info-text">{APPOINTMENT_DATA.address}</p>
              </div>

              <a href={APPOINTMENT_DATA.phoneHref} className="touch-info-item touch-info-link">
                <div className="touch-icon-badge" aria-hidden="true">
                  <Phone size={18} color="#FFFFFF" />
                </div>
                <span className="touch-info-text" style={{ fontWeight: 700 }}>
                  {APPOINTMENT_DATA.phoneDisplay}
                </span>
              </a>

              <a href={APPOINTMENT_DATA.emailHref} className="touch-info-item touch-info-link">
                <div className="touch-icon-badge" aria-hidden="true">
                  <Mail size={18} color="#FFFFFF" />
                </div>
                <span className="touch-info-text" style={{ fontWeight: 600 }}>
                  {APPOINTMENT_DATA.email}
                </span>
              </a>
            </div>

            <div style={{ marginTop: '24px' }}>
              <Link to={APPOINTMENT_DATA.ctaHref} className="btn-primary">
                <span>{APPOINTMENT_DATA.ctaLabel}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </TiltGlassCard>

          {/* Right Embedded Google Map */}
          <div className="touch-map-card glass-surface reflective-border">
            <iframe
              title="Ruby Hall Clinic, Wanowrie Map"
              src={APPOINTMENT_DATA.mapEmbedUrl}
              className="touch-map-iframe"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a
              href={APPOINTMENT_DATA.mapOpenUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary touch-map-open-btn"
            >
              <MapPin size={15} aria-hidden="true" />
              <span>Open in Maps</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
