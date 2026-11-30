import {
  Sparkles,
  ArrowRight,
  MapPin,
  Clock,
  Video,
  Phone,
  CalendarCheck,
  Building2,
} from 'lucide-react';
import { SITE_META } from '../data/siteData';
import { Link } from '../context/RouterContext';
import '../styles/services-page.css';

const SERVICES_DATA = [
  {
    id: 'depression',
    title: 'Depression',
    shortDesc:
      'Personalized mental health care, emotional support, and evidence-based treatment for persistent low mood.',
    image: '/services-assets/service-depression.jpg',
    glowIcon: '/services-assets/icon-glow-depression.png',
    alt: 'Depression Treatment in Pune - Dr. Manish Bajpayee',
    href: '/best-depression-treatment-doctors-in-pune/',
  },
  {
    id: 'anxiety',
    title: 'Anxiety',
    shortDesc:
      'Compassionate psychiatric evaluation and tailored care for excessive worry, panic, and stress.',
    image: '/services-assets/service-anxiety.jpg',
    glowIcon: '/services-assets/icon-glow-anxiety.png',
    alt: 'Anxiety Treatment in Pune - Dr. Manish Bajpayee',
    href: '/best-anxiety-disorders-treatment-doctors-in-pune/',
  },
  {
    id: 'schizophrenia',
    title: 'Schizophrenia',
    shortDesc:
      'Comprehensive psychiatric assessment, accurate diagnosis, and long-term support for stability.',
    image: '/services-assets/service-schizophrenia.jpg',
    glowIcon: '/services-assets/icon-glow-schizophrenia.png',
    alt: 'Schizophrenia Treatment in Pune - Dr. Manish Bajpayee',
    href: '/best-schizophrenia-treatment-doctors-in-pune/',
  },
  {
    id: 'addiction',
    title: 'Addiction',
    shortDesc:
      'Recovery-focused treatment plans for alcohol, tobacco, drug dependence, and behavioral addictions.',
    image: '/services-assets/service-addiction.jpg',
    glowIcon: '/services-assets/icon-glow-addiction.png',
    alt: 'De-addiction Treatment in Pune - Dr. Manish Bajpayee',
    href: '/best-de-addiction-treatment-doctors-in-pune/',
  },
  {
    id: 'bipolar',
    title: 'Bipolar Mood Disorders',
    shortDesc:
      'Accurate diagnosis and mood stabilization support for managing mania and depressive episodes.',
    image: '/services-assets/service-bipolar.jpg',
    glowIcon: '/services-assets/icon-glow-bipolar.png',
    alt: 'Bipolar Mood Disorders Treatment in Pune - Dr. Manish Bajpayee',
    href: '/best-bipolar-mood-disorders-treatment-doctors-in-pune/',
  },
  {
    id: 'sleep',
    title: 'Sleep Disorder',
    shortDesc:
      'Targeted evaluation and treatment for insomnia, disrupted sleep cycles, and restorative rest.',
    image: '/services-assets/service-sleep.jpg',
    glowIcon: '/services-assets/icon-glow-sleep.png',
    alt: 'Sleep Disorders Treatment in Pune - Dr. Manish Bajpayee',
    href: '/best-doctors-for-sleep-disorders-treatment-in-pune/',
  },
  {
    id: 'sexual',
    title: 'Sexual Disorder',
    shortDesc:
      'Confidential, sensitive counseling, CBT, and medical care in a judgment-free environment.',
    image: '/services-assets/service-sexual.jpg',
    glowIcon: '/services-assets/icon-glow-sexual.png',
    alt: 'Sexual Disorders Treatment in Pune - Dr. Manish Bajpayee',
    href: '/sexual-disorders/',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    id: 'evidence',
    title: 'Evidence-Based Care',
    desc: 'Trusted, scientific and modern treatment methods',
    icon: '/services-assets/icon-feature-evidence.png',
  },
  {
    id: 'personalized',
    title: 'Personalized Treatment',
    desc: 'Care plans tailored to your unique needs',
    icon: '/services-assets/icon-feature-personalized.png',
  },
  {
    id: 'expertise',
    title: 'Experienced Expertise',
    desc: 'Nearly 33 years of psychiatric experience',
    icon: '/services-assets/icon-feature-expertise.png',
  },
  {
    id: 'confidential',
    title: 'Confidential & Supportive',
    desc: 'A safe, private and non-judgmental space',
    icon: '/services-assets/icon-feature-confidential.png',
  },
];

const LOCATION_ITEMS = [
  {
    id: 'sirona',
    name: "Sirona's Healing Centre, Wanowrie",
    timing: 'Mon-Sat : 10:00am – 1:00pm',
    note: 'Online Consultation On Appointment Basis.',
    phoneDisplay: '8806767666',
    phoneHref: 'tel:8806767666',
    image: '/services-assets/hospital-sirona.jpg',
  },
  {
    id: 'ruby-hall',
    name: 'Ruby Hall Clinic, Wanowrie',
    timing: 'Mon-Sat : 4:00pm – 8:00pm',
    note: 'Online Consultation On Appointment Basis.',
    phoneDisplay: '02066494949',
    phoneHref: 'tel:02066494949',
    image: '/services-assets/hospital-ruby-hall.jpg',
  },
  {
    id: 'inamdar',
    name: 'Inamdar Multispeciality Hospital',
    timing: 'Mon-Sat : 10:00am – 1:00pm',
    note: 'Online Consultation On Appointment Basis.',
    phoneDisplay: '8806767666',
    phoneHref: 'tel:8806767666',
    image: '/services-assets/hospital-inamdar.jpg',
  },
];

export default function ServicesPage() {
  const primaryServices = SERVICES_DATA.slice(0, 6);
  const wideService = SERVICES_DATA[6];

  return (
    <div className="services-page-wrap">
      {/* ─── 1. CINEMATIC HERO SECTION ─── */}
      <section className="srv-hero-section">
        <div className="container">
          <div className="srv-hero-grid">
            <div className="srv-hero-left">
              <div className="srv-breadcrumb-wrap">
                <nav className="srv-breadcrumb" aria-label="Breadcrumb">
                  <Link to="/">Home</Link>
                  <span className="sep" aria-hidden="true">/</span>
                  <span className="current" aria-current="page">Our Services</span>
                </nav>
              </div>

              <div className="srv-hero-badge">
                <Sparkles size={14} color="#00BFFF" aria-hidden="true" />
                <span>SPECIALIZED PSYCHIATRIC CARE</span>
              </div>

              <h1 className="srv-hero-title">Our Services</h1>
              <p className="srv-hero-desc">
                Specialized help for your psychological health — personalized evaluation, counseling, and evidence-based treatment.
              </p>

              <div className="srv-hero-pills" role="list">
                <div className="srv-hero-pill-btn" role="listitem">
                  <img src="/services-assets/icon-glow-brain.png" alt="" aria-hidden="true" />
                  <span>Evaluation</span>
                </div>
                <div className="srv-hero-pill-btn" role="listitem">
                  <img src="/services-assets/icon-glow-chat.png" alt="" aria-hidden="true" />
                  <span>Counseling</span>
                </div>
                <div className="srv-hero-pill-btn" role="listitem">
                  <img src="/services-assets/icon-glow-heart-hands.png" alt="" aria-hidden="true" />
                  <span>Treatment</span>
                </div>
              </div>
            </div>

            <div className="srv-hero-stage">
              <img
                src="/about-assets/brain-head-illustration.png"
                alt=""
                className="srv-hero-head-contour-img"
                aria-hidden="true"
              />
              <div className="srv-hero-hands-image-wrap">
                <img
                  src="/services-assets/hero-brain-hands-full.jpg"
                  alt="Compassionate Psychiatric Care"
                  className="srv-hero-hands-image"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. COMPREHENSIVE PSYCHIATRY SERVICES ─── */}
      <section className="srv-section">
        <div className="container">
          <header className="srv-sec-header">
            <div className="srv-sec-title-wrap">
              <span className="srv-title-line" aria-hidden="true" />
              <h2 className="srv-sec-title">Comprehensive Psychiatry Services</h2>
              <span className="srv-title-line rev" aria-hidden="true" />
            </div>
            <p className="srv-sec-subtitle">
              Personalized and evidence-based care for a wide range of mental health concerns.
            </p>
          </header>

          <div className="srv-cards-grid">
            {primaryServices.map((service) => (
              <article key={service.id} className="srv-card">
                <Link to={service.href} className="srv-card-media" tabIndex="-1" aria-hidden="true">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    width="380"
                    height="200"
                  />
                  <div className="srv-card-icon-badge">
                    <img src={service.glowIcon} alt="" aria-hidden="true" />
                  </div>
                  <svg
                    className="srv-card-media-wave"
                    viewBox="0 0 400 24"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M0,24 C140,2 260,2 400,24 L400,24 L0,24 Z" fill="#FFFFFF" />
                  </svg>
                </Link>

                <div className="srv-card-body">
                  <h3 className="srv-card-title">{service.title}</h3>
                  <p className="srv-card-desc">{service.shortDesc}</p>
                  <Link to={service.href} className="btn-srv-readmore">
                    <span>Read More</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}

            {/* 7th Card: Wide Horizontal Layout */}
            {wideService && (
              <article className="srv-card-wide">
                <Link to={wideService.href} className="srv-card-wide-media" tabIndex="-1" aria-hidden="true">
                  <img
                    src={wideService.image}
                    alt={wideService.alt}
                    loading="lazy"
                    width="420"
                    height="220"
                  />
                  <div className="srv-card-icon-badge">
                    <img src={wideService.glowIcon} alt="" aria-hidden="true" />
                  </div>
                </Link>

                <div className="srv-card-wide-body">
                  <h3 className="srv-card-title">{wideService.title}</h3>
                  <p className="srv-card-desc" style={{ maxWidth: '640px' }}>{wideService.shortDesc}</p>
                  <Link to={wideService.href} className="btn-srv-readmore">
                    <span>Read More</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>

                <svg
                  className="srv-card-wide-watermark"
                  viewBox="0 0 100 100"
                  fill="none"
                  stroke="#075BEA"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="44" cy="56" r="22" />
                  <path d="M44 78v16M36 86h16" />
                  <path d="M60 40l24-24M68 16h16v16" />
                </svg>
              </article>
            )}
          </div>
        </div>
      </section>

      {/* ─── 3. WHY CHOOSE OUR SERVICES ─── */}
      <section className="srv-why-section">
        <div className="container">
          <div className="srv-why-panel">
            <header className="srv-sec-header" style={{ marginBottom: '24px' }}>
              <div className="srv-sec-title-wrap">
                <span className="srv-title-line" aria-hidden="true" />
                <h2 className="srv-sec-title">Why Choose Our Services?</h2>
                <span className="srv-title-line rev" aria-hidden="true" />
              </div>
            </header>

            <div className="srv-why-grid">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div key={item.id} className="srv-why-item">
                  <div className="srv-why-icon-wrap">
                    <img src={item.icon} alt="" aria-hidden="true" />
                  </div>
                  <h3 className="srv-why-title">{item.title}</h3>
                  <p className="srv-why-desc">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. CONSULTATION LOCATIONS ─── */}
      <section className="srv-locations-section">
        <div className="container">
          <header className="srv-sec-header">
            <div className="srv-sec-title-wrap">
              <span className="srv-title-line" aria-hidden="true" />
              <MapPin size={26} color="#075BEA" aria-hidden="true" />
              <h2 className="srv-sec-title">Consultation Locations</h2>
              <span className="srv-title-line rev" aria-hidden="true" />
            </div>
            <p className="srv-sec-subtitle">
              Consultation available at leading centres in Pune
            </p>
          </header>

          <div className="srv-locations-grid">
            {LOCATION_ITEMS.map((loc) => (
              <article key={loc.id} className="srv-loc-card">
                <div className="srv-loc-media">
                  <img src={loc.image} alt={loc.name} loading="lazy" />
                  <div className="srv-loc-badge" aria-hidden="true">
                    <Building2 size={16} color="#00BFFF" />
                  </div>
                </div>

                <div className="srv-loc-body">
                  <h3 className="srv-loc-name">
                    <MapPin size={18} color="#075BEA" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                    <span>{loc.name}</span>
                  </h3>

                  <div className="srv-loc-timing">
                    <Clock size={15} color="#075BEA" style={{ flexShrink: 0 }} aria-hidden="true" />
                    <span>{loc.timing}</span>
                  </div>

                  <div className="srv-loc-note">
                    <Video size={14} color="#075BEA" style={{ flexShrink: 0 }} aria-hidden="true" />
                    <span>{loc.note}</span>
                  </div>

                  <a href={loc.phoneHref} className="btn-loc-phone">
                    <Phone size={15} aria-hidden="true" />
                    <span>{loc.phoneDisplay}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. FINAL CINEMATIC BANNER ─── */}
      <section className="srv-banner-section">
        <div className="container">
          <div className="srv-final-banner">
            <div className="srv-banner-glow-1" aria-hidden="true" />
            <div className="srv-banner-glow-2" aria-hidden="true" />

            <div className="srv-banner-hands-wrap">
              <img
                src="/services-assets/hero-brain-hands.jpg"
                alt="Healing Minds, Transforming Lives"
                className="srv-banner-hands"
              />
            </div>

            <div className="srv-banner-center">
              <h2 className="srv-banner-quote">
                “Healing Minds,<br />Transforming Lives”
              </h2>
            </div>

            <div className="srv-banner-sep" aria-hidden="true" />

            <p className="srv-banner-desc">
              Compassionate, evidence-based and personalized psychiatric care for a healthier mind and a better quality of life.
            </p>

            <Link to={SITE_META.contactUrl} className="btn-srv-banner-appointment">
              <CalendarCheck size={18} color="#075BEA" aria-hidden="true" />
              <span>Make An Appointment</span>
              <ArrowRight size={16} color="#075BEA" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
