import {
  ArrowRight,
  Calendar,
  CalendarCheck,
  Clock,
  MapPin,
  Phone,
  Stethoscope,
  User,
} from 'lucide-react';
import { DOCTOR_PROFILE, SITE_META } from '../data/siteData';
import { Link } from '../context/RouterContext';
import '../styles/about-page.css';

const EXPERIENCE_CARDS = [
  {
    icon: '/about-assets/experience-calender-icon.svg',
    titleLine1: '33 Years',
    titleLine2: 'Clinical Experience',
    desc: 'Decades of dedicated psychiatric practice',
  },
  {
    icon: '/about-assets/army-cap-icon.svg',
    titleLine1: 'Ex-Army',
    titleLine2: 'Psychiatrist',
    desc: 'Discipline, empathy and structured clinical expertise',
  },
  {
    icon: '/about-assets/graduation-cap-icon.svg',
    titleLine1: 'Former Professor',
    titleLine2: '& HOD (MIMER)',
    desc: 'Leadership in academic teaching and clinical training',
  },
  {
    icon: '/about-assets/target-approach-icon.svg',
    titleLine1: 'Result-Oriented',
    titleLine2: 'Approach',
    desc: 'Personalized and compassionate care for lasting mental wellness',
  },
];

const EXPERTISE_CARDS = [
  {
    icon: '/about-assets/geriatric-icon.svg',
    title: 'Geriatric Psychiatry',
    desc: 'Specialized mental health care for older adults.',
  },
  {
    icon: '/about-assets/adult-psych-icon.svg',
    title: 'Adult Psychiatry',
    desc: 'Diagnosis and treatment for a wide range of adult mental health conditions.',
  },
  {
    icon: '/about-assets/child-psych-icon.svg',
    title: 'Child and Adolescent Psychiatry',
    desc: 'Compassionate care for children and adolescents.',
  },
  {
    icon: '/about-assets/addiction-icon.svg',
    title: 'Drug and Alcohol Dependence Psychiatry',
    desc: 'Assessment, treatment and long-term recovery support.',
  },
  {
    icon: '/about-assets/bipolar-icon.svg',
    title: 'Bipolar Mood Disorders',
    desc: 'Comprehensive management for mood stability and better quality of life.',
  },
  {
    icon: '/about-assets/anxiety-icon.svg',
    title: 'Anxiety and Depression',
    desc: 'Evidence-based treatment for anxiety, depression and related concerns.',
  },
];

const JOURNEY_STEPS = [
  {
    icon: '/about-assets/clinical-practice-icon.svg',
    title: 'Clinical Practice',
    desc: 'Nearly 33 Years of distinguished experience in Psychiatry',
  },
  {
    icon: '/about-assets/ex-army-icon.svg',
    title: 'Ex-Army Psychiatrist',
    desc: 'Served as an Army Psychiatrist',
  },
  {
    icon: '/about-assets/professor-icon.svg',
    title: 'Former Professor & HOD (MIMER)',
    desc: 'Served as Professor and Head of Department at MIMER',
  },
  {
    icon: '/about-assets/advocate-icon.svg',
    title: 'Mental Health Advocate',
    desc: 'Continues to provide compassionate, result-oriented care for all age groups',
  },
];

const LOCATIONS = [
  {
    id: 'sirona',
    name: "Sirona's Healing Centre, Wanowrie",
    image: '/about-assets/sirona-hospital.jpg',
    timing: 'Mon-Sat : 10:00am – 1:00pm',
    note: 'Online Consultation On Appointment Basis.',
    phone: '8806767666',
    phoneHref: 'tel:8806767666',
  },
  {
    id: 'ruby-hall',
    name: 'Ruby Hall Clinic, Wanowrie',
    image: '/about-assets/ruby-hall-clinic.jpg',
    timing: 'Mon-Sat : 4:00pm – 8:00pm',
    note: 'Online Consultation On Appointment Basis.',
    phone: '02066494949',
    phoneHref: 'tel:02066494949',
  },
  {
    id: 'inamdar',
    name: 'Inamdar Multispecialty Hospital',
    image: '/about-assets/inamdar-hospital.jpg',
    timing: 'Mon-Sat : 10:00am – 1:00pm',
    note: 'Online Consultation On Appointment Basis.',
    phone: '8806767666',
    phoneHref: 'tel:8806767666',
  },
];

export default function AboutPage() {
  return (
    <div className="about-page-wrapper">
      {/* ─── 1. HERO SECTION ─── */}
      <section className="about-hero-section">
        <div className="container">
          <div className="about-hero-grid">
            {/* Left Content */}
            <div className="about-hero-left">
              <div className="about-breadcrumb-wrap">
                <nav className="about-breadcrumb" aria-label="Breadcrumb">
                  <Link to="/">Home</Link>
                  <span className="sep" aria-hidden="true">/</span>
                  <span className="current" aria-current="page">About Us</span>
                </nav>
              </div>

              <div>
                <div className="about-hero-badge">
                  <Stethoscope size={14} color="#00E5FF" aria-hidden="true" />
                  <span>CONSULTANT PSYCHIATRIST</span>
                </div>
              </div>

              <h1 className="about-hero-title">
                About Dr. Manish
                <br />
                Bajpayee
              </h1>

              <p className="about-hero-desc">
                Nearly 33 Years of Distinguished Experience — Compassionate,
                result-oriented mental health care in Pune.
              </p>

              <div className="about-hero-chips">
                <div className="about-hero-chip">
                  <User size={15} color="#45C9FF" aria-hidden="true" />
                  <span>Consultant Psychiatrist</span>
                </div>
                <div className="about-hero-chip">
                  <Calendar size={15} color="#45C9FF" aria-hidden="true" />
                  <span>Nearly 33 Years Experience</span>
                </div>
              </div>

              <div className="about-hero-actions">
                <Link to={SITE_META.contactUrl} className="btn-about-primary">
                  <span>Make An Appointment</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a href={SITE_META.primaryPhoneHref} className="btn-about-secondary">
                  <Phone size={15} color="#FFFFFF" aria-hidden="true" />
                  <span>{SITE_META.primaryPhoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Right Stage with Doctor Photo & Glowing Graphics */}
            <div className="about-hero-stage">
              <div className="about-hero-aura" aria-hidden="true" />
              <img
                src="/about-assets/brain-head-illustration.png"
                alt=""
                className="about-hero-brain-illus"
                aria-hidden="true"
              />
              <div className="about-hero-photo-wrap">
                <img
                  src="/about-assets/doctor-hero.png"
                  alt="Dr. Manish Bajpayee - Consultant Psychiatrist"
                  width="340"
                  height="420"
                  className="about-hero-photo"
                  loading="eager"
                />
                <div className="about-hero-badge-overlay">
                  <img
                    src="/about-assets/experience-badge.png"
                    alt="33+ Years of Experience"
                    width="145"
                    height="145"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. 4 EXPERIENCE CARDS ─── */}
      <section className="about-exp-section" aria-label="Experience Highlights">
        <div className="container">
          <div className="about-exp-grid">
            {EXPERIENCE_CARDS.map((card, idx) => (
              <div key={idx} className="about-exp-card">
                <div className="about-exp-icon" aria-hidden="true">
                  <img src={card.icon} alt="" width="48" height="48" />
                </div>
                <div className="about-exp-body">
                  <h3 className="about-exp-title">
                    {card.titleLine1}
                    <br />
                    {card.titleLine2}
                  </h3>
                  <p className="about-exp-desc">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. ABOUT DOCTOR SECTION ─── */}
      <section className="about-doc-section" aria-label="Know Your Doctor">
        <div className="container">
          <div className="about-doc-grid">
            {/* Left Column: Doctor Desk Portrait */}
            <div className="about-doc-media-col">
              <div className="about-doc-frame">
                <img
                  src="/doctor-desk.jpg"
                  alt="Dr. Manish Bajpayee at Consultation Desk"
                  width="460"
                  height="380"
                  className="about-doc-photo"
                  loading="lazy"
                />
                <div className="about-doc-frame-glow" aria-hidden="true" />
              </div>
            </div>

            {/* Right Column: Doctor Info with floating illustrations */}
            <div className="about-doc-content-col">
              <img
                src="/about-assets/brain-outline.svg"
                alt=""
                className="about-doc-brain-bg"
                aria-hidden="true"
              />
              <p className="about-doc-tag">KNOW YOUR DOCTOR</p>
              <h2 className="about-doc-heading">Dr. Manish Bajpayee</h2>
              <div className="about-doc-pill">
                <span>Consultant Psychiatrist • Nearly 33 Years Experience</span>
              </div>
              <div className="about-doc-bio-wrap">
                <p className="about-doc-bio">
                  Dr. Manish Bajpayee is a highly accomplished professional with nearly 33 years of
                  distinguished experience in Geriatric Psychiatry, Adult Psychiatry, Child and Adolescent
                  Psychiatry, Drug and Alcohol Dependence Psychiatry, and Psychiatry. He is an ex-Army
                  Psychiatrist and has also served as an ex-Professor and Head of Department at the
                  Maharashtra Institute of Medical Education and Research (MIMER).
                </p>
                <div className="about-doc-books-wrap">
                  <img
                    src="/about-assets/medical-books-stethoscope.png"
                    alt=""
                    className="about-doc-books-decor"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. AREAS OF EXPERTISE ─── */}
      <section className="about-specialties-section" aria-label="Areas of Expertise">
        <div className="container">
          <div className="about-sec-header">
            <h2 className="about-sec-title">Areas of Expertise</h2>
            <p className="about-sec-subtitle">
              Comprehensive and compassionate mental health care across all age groups
            </p>
          </div>

          <div className="about-specs-grid">
            {EXPERTISE_CARDS.map((spec, idx) => (
              <div key={idx} className="about-spec-card">
                <div className="about-spec-icon" aria-hidden="true">
                  <img src={spec.icon} alt="" width="56" height="56" />
                </div>
                <div className="about-spec-body">
                  <h3 className="about-spec-title">{spec.title}</h3>
                  <p className="about-spec-desc">{spec.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. PROFESSIONAL JOURNEY ─── */}
      <section className="about-journey-section" aria-label="Professional Journey">
        <div className="container">
          <div className="about-sec-header">
            <h2 className="about-sec-title">Professional Journey</h2>
            <p className="about-sec-subtitle">
              A distinguished career dedicated to mental health care, clinical practice and academic contribution
            </p>
          </div>

          <div className="about-journey-flow">
            <div className="about-journey-track" aria-hidden="true" />
            {JOURNEY_STEPS.map((step, idx) => (
              <div key={idx} className="about-journey-step-item">
                <div className="about-journey-col">
                  <div className="about-journey-icon" aria-hidden="true">
                    <img src={step.icon} alt="" width="48" height="48" />
                  </div>
                  <div className="about-journey-card">
                    <h3 className="about-journey-title">{step.title}</h3>
                    <p className="about-journey-desc">{step.desc}</p>
                  </div>
                </div>
                {idx < JOURNEY_STEPS.length - 1 && (
                  <div className="about-journey-arrow" aria-hidden="true">
                    »
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 6. CONSULTATION LOCATIONS ─── */}
      <section className="about-locations-section" aria-label="Consultation Locations">
        <div className="container">
          <div className="about-locations-header">
            <h2 className="about-locations-title">
              <MapPin size={26} color="#0070F3" aria-hidden="true" />
              <span>Consultation Locations</span>
            </h2>
            <p className="about-sec-subtitle">
              Consultation available at leading centres in Pune
            </p>
          </div>

          <div className="about-locations-grid">
            {LOCATIONS.map((loc) => (
              <div key={loc.id} className="about-location-card">
                <div className="about-location-media">
                  <img src={loc.image} alt={loc.name} width="360" height="150" loading="lazy" />
                </div>

                <div className="about-location-body">
                  <h3 className="about-location-name">
                    <MapPin size={17} color="#0070F3" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                    <span>{loc.name}</span>
                  </h3>

                  <div className="about-location-timing">
                    <Clock size={15} color="#0070F3" style={{ flexShrink: 0 }} aria-hidden="true" />
                    <span>{loc.timing}</span>
                  </div>

                  <div className="about-location-note">
                    <span className="about-loc-dot" aria-hidden="true" />
                    <span>{loc.note}</span>
                  </div>

                  <a href={loc.phoneHref} className="btn-location-phone">
                    <Phone size={14} aria-hidden="true" />
                    <span>{loc.phone}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 7. FINAL BANNER ─── */}
      <section className="about-banner-section" aria-label="Call to Action">
        <div className="container">
          <div className="about-final-banner">
            <div className="about-banner-glow-1" aria-hidden="true" />
            <div className="about-banner-glow-2" aria-hidden="true" />

            {/* Glowing Hands Image */}
            <div className="about-banner-hands-wrap">
              <img
                src="/about-assets/healing-brain-hands.png"
                alt=""
                width="135"
                height="100"
                className="about-banner-hands"
                aria-hidden="true"
              />
            </div>

            {/* Quote */}
            <div className="about-banner-quote">
              “Healing Minds,
              <br />
              Transforming Lives”
            </div>

            {/* Supporting Text */}
            <p className="about-banner-desc">
              Compassionate, evidence-based and personalized psychiatric care for a healthier mind and a better quality of life.
            </p>

            {/* Appointment Button */}
            <Link to={SITE_META.contactUrl} className="btn-banner-appointment">
              <CalendarCheck size={16} color="#0052CC" aria-hidden="true" />
              <span>Make An Appointment</span>
              <ArrowRight size={15} color="#0052CC" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
