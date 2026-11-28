import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
  Video,
} from 'lucide-react';
import { APPOINTMENT_DATA, CLINIC_LOCATIONS, SITE_META } from '../data/siteData';
import { Link } from '../context/RouterContext';
import TiltGlassCard from '../components/TiltGlassCard';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    clinic: "Sirona's Healing Centre, Wanowrie",
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setError('Please enter your name and phone number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <>
      <section className="inner-hero">
        <div className="ambient-orb" style={{ width: '420px', height: '420px', background: 'rgba(7, 89, 216, 0.35)', top: '-120px', right: '-80px' }} aria-hidden="true" />
        <div className="ambient-orb" style={{ width: '320px', height: '320px', background: 'rgba(69, 201, 255, 0.16)', bottom: '-80px', left: '-60px' }} aria-hidden="true" />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Contact Us</span>
          </nav>

          <div className="hero-pill-badge" style={{ marginTop: '14px' }}>
            <Phone size={15} color="#45C9FF" aria-hidden="true" />
            <span>GET IN TOUCH</span>
          </div>

          <h1 className="inner-hero-title">Contact Us</h1>
          <p className="inner-hero-subtitle">
            Schedule an in-clinic appointment in Wanowrie or Kondhwa, Pune, or request an online consultation.
          </p>
        </div>
      </section>

      {/* Contact Cards + Form */}
      <section className="inner-section">
        <div className="container">
          <div className="contact-page-grid">
            {/* Left Info & Clinic Locations */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <TiltGlassCard maxTilt={4} className="detail-card glass-surface reflective-border">
                <h2 className="detail-card-title">Get In Touch</h2>
                <div className="touch-info-list" style={{ marginTop: '16px' }}>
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
                      Ruby Hall Clinic: {APPOINTMENT_DATA.phoneDisplay}
                    </span>
                  </a>

                  <a href={SITE_META.primaryPhoneHref} className="touch-info-item touch-info-link">
                    <div className="touch-icon-badge" aria-hidden="true">
                      <Phone size={18} color="#FFFFFF" />
                    </div>
                    <span className="touch-info-text" style={{ fontWeight: 700 }}>
                      Direct Line: {SITE_META.primaryPhoneDisplay}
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
              </TiltGlassCard>

              {/* Clinic Timings List */}
              {CLINIC_LOCATIONS.map((clinic) => (
                <div key={clinic.id} className="contact-clinic-mini glass-surface reflective-border">
                  <div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--navy)' }}>
                      {clinic.name}
                    </h3>
                    <p style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                      <Clock size={14} color="#0759D8" aria-hidden="true" />
                      <span>{clinic.timing}</span>
                    </p>
                    <p style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', color: 'var(--royal)', marginTop: '3px' }}>
                      <Video size={13} aria-hidden="true" />
                      <span>{clinic.note}</span>
                    </p>
                  </div>
                  <a href={clinic.phoneHref} className="btn-primary" style={{ padding: '9px 16px', fontSize: '0.84rem', flexShrink: 0 }}>
                    <Phone size={14} aria-hidden="true" />
                    <span>{clinic.phoneDisplay}</span>
                  </a>
                </div>
              ))}
            </div>

            {/* Right Appointment / Message Form */}
            <TiltGlassCard maxTilt={3} className="detail-card glass-surface reflective-border">
              <h2 className="detail-card-title">Send Us a Message</h2>
              <p className="detail-card-text" style={{ marginBottom: '20px' }}>
                Fill out the form below to request an appointment or ask a question. Your details remain strictly confidential.
              </p>

              {submitted ? (
                <div className="form-success-box" role="status">
                  <CheckCircle2 size={32} color="#0759D8" aria-hidden="true" />
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--navy)', marginTop: '10px' }}>
                    Appointment Request Received
                  </h3>
                  <p style={{ fontSize: '0.94rem', color: 'var(--text-muted)', marginTop: '6px' }}>
                    Thank you, {formData.name}. For immediate confirmation, please call{' '}
                    <a href={SITE_META.primaryPhoneHref} style={{ color: 'var(--royal)', fontWeight: 700 }}>
                      {SITE_META.primaryPhoneDisplay}
                    </a>{' '}
                    or email{' '}
                    <a href={SITE_META.emailHref} style={{ color: 'var(--royal)', fontWeight: 700 }}>
                      {SITE_META.email}
                    </a>.
                  </p>
                  <button
                    type="button"
                    className="btn-glass-light"
                    style={{ marginTop: '18px' }}
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        clinic: "Sirona's Healing Centre, Wanowrie",
                        message: '',
                      });
                    }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form" noValidate>
                  {error && (
                    <p className="form-error" role="alert">
                      {error}
                    </p>
                  )}

                  <div className="form-group">
                    <label htmlFor="contact-name" className="form-label">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Enter your full name"
                      className="form-input"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label htmlFor="contact-email" className="form-label">
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="you@example.com"
                        className="form-input"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-phone" className="form-label">
                        Your Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        placeholder="+91 98XXXXXXXX"
                        className="form-input"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-clinic" className="form-label">
                      Preferred Location / Mode
                    </label>
                    <select
                      id="contact-clinic"
                      className="form-input"
                      value={formData.clinic}
                      onChange={(e) => setFormData({ ...formData, clinic: e.target.value })}
                    >
                      <option value="Sirona's Healing Centre, Wanowrie">Sirona&apos;s Healing Centre, Wanowrie (10am – 1pm)</option>
                      <option value="Ruby Hall Clinic, Wanowrie">Ruby Hall Clinic, Wanowrie (4pm – 8pm)</option>
                      <option value="Inamdar Multispecialty Hospital">Inamdar Multispecialty Hospital (10am – 1pm)</option>
                      <option value="Online Consultation">Online Consultation (On Appointment Basis)</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message" className="form-label">
                      Your Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows="4"
                      placeholder="Briefly share your concern or preferred appointment date..."
                      className="form-input"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '6px' }}>
                    <Send size={16} aria-hidden="true" />
                    <span>Send Request</span>
                  </button>
                </form>
              )}
            </TiltGlassCard>
          </div>

          {/* Embedded Google Map */}
          <div className="touch-map-card glass-surface reflective-border reveal-up" style={{ marginTop: '36px', height: '380px' }}>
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
      </section>
    </>
  );
}
