import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './styles/sections.css';

import { RouterProvider } from './context/RouterContext';
import { useRouter } from './context/routerUtils';
import { SERVICE_DETAILS } from './data/serviceDetails';
import SpotlightCursor from './components/SpotlightCursor';
import PageLoader from './components/PageLoader';
import WhatsAppFloatingButton from './components/WhatsAppFloatingButton';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ClinicLocations from './components/ClinicLocations';
import DoctorIntro from './components/DoctorIntro';
import ServicesGrid from './components/ServicesGrid';
import TestimonialsSection from './components/TestimonialsSection';
import AppointmentSection from './components/AppointmentSection';
import Footer from './components/Footer';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ContactPage from './pages/ContactPage';

gsap.registerPlugin(ScrollTrigger);

const PAGE_META = {
  '/': {
    title: 'Best Psychiatrists in Pune | Top Mental Health Doctors & Clinics',
    description:
      'Find the best psychiatrists in Pune for anxiety, depression, stress & mental health care. Book expert consultation with trusted doctors near you.',
  },
  '/about-us/': {
    title: 'About Us | Best Psychiatrists in Pune | Expert Mental Health Care',
    description:
      'Learn about Dr. Manish Bajpayee, Consultant Psychiatrist in Pune with nearly 33 years of experience offering compassionate mental health care.',
  },
  '/services/': {
    title: 'Our Services | Dr. Manish Bajpayee | Psychiatrist in Pune',
    description:
      'Specialized psychiatric care for Depression, Anxiety, Schizophrenia, Addiction, Bipolar Mood Disorders, Sleep Disorders, and Sexual Disorders in Pune.',
  },
  '/contact-us/': {
    title: 'Contact Us | Dr. Manish Bajpayee | Psychiatrist in Pune',
    description:
      "Book an appointment with Dr. Manish Bajpayee at Ruby Hall Clinic Wanowrie, Sirona's Healing Centre, or Inamdar Multispecialty Hospital, Pune.",
  },
};

const LEGACY_REDIRECTS = {
  '/depression/': '/best-depression-treatment-doctors-in-pune/',
  '/anxiety/': '/best-anxiety-disorders-treatment-doctors-in-pune/',
  '/schizophrenia/': '/best-schizophrenia-treatment-doctors-in-pune/',
  '/addiction/': '/best-de-addiction-treatment-doctors-in-pune/',
  '/bipolar-mood-disorders/': '/best-bipolar-mood-disorders-treatment-doctors-in-pune/',
  '/sleep-disorder/': '/best-doctors-for-sleep-disorders-treatment-in-pune/',
  '/home/': '/',
};

const CANONICAL_BASE = 'https://bestpsychiatristsinpune.in';

function setMetaTag(selector, attr, value) {
  const el = document.querySelector(selector);
  if (el && value) {
    el.setAttribute(attr, value);
  }
}

function AppShell() {
  const [loaded, setLoaded] = useState(false);
  const rootRef = useRef(null);
  const { path, navigate } = useRouter();

  const handleLoaderComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  // Client-side redirect for legacy WordPress short URLs
  useEffect(() => {
    const target = LEGACY_REDIRECTS[path];
    if (target) {
      navigate(target, { replace: true });
    }
  }, [path, navigate]);

  // Update document title, meta description, canonical & social tags per route
  useEffect(() => {
    const resolvedPath = LEGACY_REDIRECTS[path] || path;
    const service = SERVICE_DETAILS[resolvedPath];
    const meta = service
      ? { title: service.metaTitle, description: service.metaDescription }
      : PAGE_META[resolvedPath] || PAGE_META['/'];

    const canonicalUrl = `${CANONICAL_BASE}${resolvedPath}`;

    document.title = meta.title;
    setMetaTag('meta[name="description"]', 'content', meta.description);
    setMetaTag('link[rel="canonical"]', 'href', canonicalUrl);
    setMetaTag('meta[property="og:title"]', 'content', meta.title);
    setMetaTag('meta[property="og:description"]', 'content', meta.description);
    setMetaTag('meta[property="og:url"]', 'content', canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', 'content', meta.title);
    setMetaTag('meta[name="twitter:description"]', 'content', meta.description);
  }, [path]);

  // GSAP animations on load and route change
  useEffect(() => {
    if (!loaded) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (path === '/') {
        gsap.from('.hero-reveal', {
          y: 26,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
        });

        gsap.to('.hero-orb-1', {
          y: 24,
          x: -16,
          duration: 6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to('.hero-orb-2', {
          y: -20,
          x: 18,
          duration: 7.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        gsap.to('.hero-parallax', {
          y: -30,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }

      gsap.utils.toArray('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('.stagger-grid').forEach((grid) => {
        const cards = grid.querySelectorAll('.stagger-card');
        if (!cards.length) return;
        gsap.from(cards, {
          y: 32,
          opacity: 0,
          duration: 0.7,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: grid,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [loaded, path]);

  const renderPage = () => {
    if (path === '/about-us/') return <AboutPage />;
    if (path === '/services/') return <ServicesPage />;
    if (path === '/contact-us/') return <ContactPage />;
    if (SERVICE_DETAILS[path]) return <ServiceDetailPage service={SERVICE_DETAILS[path]} />;

    return (
      <>
        <HeroSection />
        <ClinicLocations />
        <ServicesGrid />
        <DoctorIntro />
        <TestimonialsSection />
        <AppointmentSection />
      </>
    );
  };

  return (
    <div ref={rootRef}>
      <a href="#content" className="skip-link">
        Skip to content
      </a>

      <SpotlightCursor />
      <WhatsAppFloatingButton />
      {!loaded && <PageLoader onComplete={handleLoaderComplete} />}

      <Navbar />

      <main id="content" key={path}>
        {renderPage()}
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
