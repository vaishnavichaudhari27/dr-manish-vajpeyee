import { useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Video,
} from 'lucide-react';
import { APPOINTMENT_DATA, CLINIC_LOCATIONS, SITE_META } from '../data/siteData';
import { Link } from '../context/RouterContext';
import '../styles/contact-page.css';

const CONTACT_CHIPS = [
  { icon: Phone, label: 'Call Us' },
  { icon: Mail, label: 'Email Us' },
  { icon: Video, label: 'Online Consult' },
];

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
    <div className="contact-page-wrap">
      {/* ─── 1. HERO ─── */}
      <section className="cnt-hero-section">
        <div className="container">
          <div className="cnt-hero-inner">
            {/* Breadcrumb */}
            <nav className="cnt-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span className="sep" aria-hidden="true">/</span>
              <span className="current" aria-current="page">Contact Us</span>
            </nav>

            {/* Badge */}
            <div className="cnt-hero-badge">
              <Phone size={14} color="#00E5FF" aria-hidden="true" />
              <span>GET IN TOUCH</span>
            </div>

            <h1 className="cnt-hero-title">Contact Us</h1>
            <p className="cnt-hero-desc">
              Schedule an in-clinic appointment in Wanowrie or Kondhwa, Pune,
              or request an online consultation.
            </p>

            {/* Chip pills */}
            <div className="cnt-hero-chips">
              {CONTACT_CHIPS.map(({ icon: Icon, label }) => (
                <div key={label} className="cnt-hero-chip">
                  <Icon size={15} color="#45C9FF" aria-hidden="true" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Ambient orbs */}
        <div className="cnt-orb cnt-orb-1" aria-hidden="true" />
        <div className="cnt-orb cnt-orb-2" aria-hidden="true" />
      </section>

      {/* ─── 2. QUICK CONTACT CARDS ROW ─── */}
      <section className="cnt-cards-section" aria-label="Quick Contact">
        <div className="container">
          <div className="cnt-quick-grid">
            {/* Phone Ruby Hall */}
            <a href={APPOINTMENT_DATA.phoneHref} className="cnt-quick-card">
              <div className="cnt-quick-icon-wrap" aria-hidden="true">
                <Phone size={22} color="#075BEA" />
              </div>
              <div className="cnt-quick-body">
                <p className="cnt-quick-label">Ruby Hall Clinic</p>
                <p className="cnt-quick-value">{APPOINTMENT_DATA.phoneDisplay}</p>
              </div>
            </a>

            {/* Phone Direct */}
            <a href={SITE_META.primaryPhoneHref} className="cnt-quick-card">
              <div className="cnt-quick-icon-wrap" aria-hidden="true">
                <Phone size={22} color="#075BEA" />
              </div>
              <div className="cnt-quick-body">
                <p className="cnt-quick-label">Direct Line</p>
                <p className="cnt-quick-value">{SITE_META.primaryPhoneDisplay}</p>
              </div>
            </a>

            {/* Email */}
            <a href={APPOINTMENT_DATA.emailHref} className="cnt-quick-card">
              <div className="cnt-quick-icon-wrap" aria-hidden="true">
                <Mail size={22} color="#075BEA" />
              </div>
              <div className="cnt-quick-body">
                <p className="cnt-quick-label">Email Us</p>
                <p className="cnt-quick-value">{APPOINTMENT_DATA.email}</p>
              </div>
            </a>

            {/* Address */}
            <div className="cnt-quick-card cnt-quick-card--no-link">
              <div className="cnt-quick-icon-wrap" aria-hidden="true">
                <MapPin size={22} color="#075BEA" />
              </div>
              <div className="cnt-quick-body">
                <p className="cnt-quick-label">Address</p>
                <p className="cnt-quick-value cnt-quick-value--small">
                  Ruby Hall Clinic, Wanowrie, Pune
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. CLINIC TIMINGS + FORM ─── */}
      <section className="cnt-main-section">
        <div className="container">
          <div className="cnt-main-grid">
            {/* Left: Clinic Timing Cards */}
            <div className="cnt-locations-col">
              <div className="cnt-sec-label">
                <Clock size={16} color="#075BEA" aria-hidden="true" />
                <span>Clinic Timings</span>
              </div>
              <h2 className="cnt-sec-heading">Consultation Locations</h2>
              <p className="cnt-sec-desc">
                Walk in or book an appointment at any of our centres in Pune.
              </p>

              <div className="cnt-clinic-list">
                {CLINIC_LOCATIONS.map((clinic) => (
                  <div key={clinic.id} className="cnt-clinic-card">
                    <div className="cnt-clinic-top">
                      <div className="cnt-clinic-dot" aria-hidden="true" />
                      <h3 className="cnt-clinic-name">{clinic.name}</h3>
                    </div>
                    <div className="cnt-clinic-row">
                      <Clock size={14} color="#075BEA" style={{ flexShrink: 0 }} aria-hidden="true" />
                      <span>{clinic.timing}</span>
                    </div>
                    <div className="cnt-clinic-row cnt-clinic-note">
                      <Video size={13} color="#075BEA" style={{ flexShrink: 0 }} aria-hidden="true" />
                      <span>{clinic.note}</span>
                    </div>
                    <a href={clinic.phoneHref} className="btn-cnt-phone">
                      <Phone size={14} aria-hidden="true" />
                      <span>{clinic.phoneDisplay}</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Appointment Form */}
            <div className="cnt-form-col">
              <div className="cnt-form-card">
                <div className="cnt-form-header">
                  <div className="cnt-form-icon-wrap" aria-hidden="true">
                    <MessageSquare size={22} color="#075BEA" />
                  </div>
                  <div>
                    <h2 className="cnt-form-title">Send Us a Message</h2>
                    <p className="cnt-form-subtitle">
                      Fill out the form to request an appointment. Your details remain strictly confidential.
                    </p>
                  </div>
                </div>

                {submitted ? (
                  <div className="cnt-success-box" role="status">
                    <CheckCircle2 size={36} color="#0759D8" aria-hidden="true" />
                    <h3 className="cnt-success-title">Appointment Request Received</h3>
                    <p className="cnt-success-text">
                      Thank you, {formData.name}. For immediate confirmation, please call{' '}
                      <a href={SITE_META.primaryPhoneHref} className="cnt-link">
                        {SITE_META.primaryPhoneDisplay}
                      </a>{' '}
                      or email{' '}
                      <a href={SITE_META.emailHref} className="cnt-link">
                        {SITE_META.email}
                      </a>.
                    </p>
                    <button
                      type="button"
                      className="btn-cnt-secondary"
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
                  <form onSubmit={handleSubmit} className="cnt-form" noValidate>
                    {error && (
                      <p className="cnt-form-error" role="alert">{error}</p>
                    )}

                    <div className="cnt-form-group">
                      <label htmlFor="cnt-name" className="cnt-form-label">Your Name *</label>
                      <input
                        id="cnt-name"
                        type="text"
                        required
                        placeholder="Enter your full name"
                        className="cnt-form-input"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>

                    <div className="cnt-form-row-2">
                      <div className="cnt-form-group">
                        <label htmlFor="cnt-email" className="cnt-form-label">Your Email</label>
                        <input
                          id="cnt-email"
                          type="email"
                          placeholder="you@example.com"
                          className="cnt-form-input"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                      </div>
                      <div className="cnt-form-group">
                        <label htmlFor="cnt-phone" className="cnt-form-label">Phone Number *</label>
                        <input
                          id="cnt-phone"
                          type="tel"
                          required
                          placeholder="+91 98XXXXXXXX"
                          className="cnt-form-input"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="cnt-form-group">
                      <label htmlFor="cnt-clinic" className="cnt-form-label">Preferred Location / Mode</label>
                      <select
                        id="cnt-clinic"
                        className="cnt-form-input"
                        value={formData.clinic}
                        onChange={(e) => setFormData({ ...formData, clinic: e.target.value })}
                      >
                        <option value="Sirona's Healing Centre, Wanowrie">Sirona&apos;s Healing Centre, Wanowrie (10am – 1pm)</option>
                        <option value="Ruby Hall Clinic, Wanowrie">Ruby Hall Clinic, Wanowrie (4pm – 8pm)</option>
                        <option value="Inamdar Multispecialty Hospital">Inamdar Multispecialty Hospital (10am – 1pm)</option>
                        <option value="Online Consultation">Online Consultation (On Appointment Basis)</option>
                      </select>
                    </div>

                    <div className="cnt-form-group">
                      <label htmlFor="cnt-message" className="cnt-form-label">Your Message</label>
                      <textarea
                        id="cnt-message"
                        rows="4"
                        placeholder="Briefly share your concern or preferred appointment date..."
                        className="cnt-form-input"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      />
                    </div>

                    <button type="submit" className="btn-cnt-primary">
                      <Send size={16} aria-hidden="true" />
                      <span>Send Request</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. MAP SECTION ─── */}
      <section className="cnt-map-section" aria-label="Location Map">
        <div className="container">
          <div className="cnt-map-card">
            <div className="cnt-map-header">
              <MapPin size={20} color="#075BEA" aria-hidden="true" />
              <h2 className="cnt-map-title">Find Us on the Map</h2>
            </div>
            <div className="cnt-map-wrap">
              <iframe
                title="Ruby Hall Clinic, Wanowrie Map"
                src={APPOINTMENT_DATA.mapEmbedUrl}
                className="cnt-map-iframe"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="cnt-map-footer">
              <p className="cnt-map-address">
                <MapPin size={15} color="#475569" style={{ flexShrink: 0 }} aria-hidden="true" />
                <span>{APPOINTMENT_DATA.address}</span>
              </p>
              <a
                href={APPOINTMENT_DATA.mapOpenUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cnt-open-maps"
              >
                <MapPin size={15} aria-hidden="true" />
                <span>Open in Maps</span>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 5. FINAL BANNER ─── */}
      <section className="cnt-banner-section">
        <div className="container">
          <div className="cnt-final-banner">
            <div className="cnt-banner-glow-1" aria-hidden="true" />
            <div className="cnt-banner-glow-2" aria-hidden="true" />

            <div className="cnt-banner-content">
              <h2 className="cnt-banner-quote">"Healing Minds, Transforming Lives"</h2>
              <p className="cnt-banner-desc">
                Compassionate, evidence-based and personalized psychiatric care for a healthier mind and a better quality of life.
              </p>
            </div>

            <Link to={SITE_META.contactUrl} className="btn-cnt-banner">
              <CalendarCheck size={18} color="#075BEA" aria-hidden="true" />
              <span>Make An Appointment</span>
              <ArrowRight size={15} color="#075BEA" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
