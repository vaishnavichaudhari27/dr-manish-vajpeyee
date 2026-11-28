import { ArrowRight, ArrowUp, Brain, MapPin, Phone } from 'lucide-react';
import { FOOTER_DATA, SITE_META } from '../data/siteData';
import { Link } from '../context/RouterContext';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Summary */}
          <div className="footer-col footer-col-brand">
            <Link to={SITE_META.homeUrl} className="footer-brand-lockup">
              <div className="footer-brand-icon" aria-hidden="true">
                <Brain size={26} color="#45C9FF" />
              </div>
              <div>
                <h3 className="footer-brand-title">{SITE_META.brandName}</h3>
                <p className="footer-brand-subtitle">{SITE_META.roleTitle}</p>
              </div>
            </Link>
            <p className="footer-about-text">{FOOTER_DATA.aboutText}</p>
            <div className="footer-quick-links">
              {FOOTER_DATA.quickLinks.map((ql) => (
                <Link key={ql.href} to={ql.href} className="footer-quick-pill">
                  {ql.label}
                </Link>
              ))}
            </div>
          </div>

          {/* All 7 Services Links */}
          <div className="footer-col footer-col-divider">
            <h2 className="footer-heading">Our Services</h2>
            <ul className="footer-services-2col">
              {FOOTER_DATA.servicesLinks.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="footer-link">
                    <ArrowRight size={14} color="#45C9FF" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Phone */}
          <div className="footer-col footer-col-divider">
            <h3 className="footer-heading">{FOOTER_DATA.locationTitle}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <MapPin
                  size={18}
                  color="#45C9FF"
                  style={{ flexShrink: 0, marginTop: '3px' }}
                  aria-hidden="true"
                />
                <p style={{ color: 'var(--text-on-dark-muted)', fontSize: '0.92rem', lineHeight: 1.65 }}>
                  {FOOTER_DATA.address}
                </p>
              </div>
              <a
                href={FOOTER_DATA.phoneHref}
                className="footer-link"
                style={{ color: '#FFFFFF', fontWeight: 700, fontSize: '1rem' }}
              >
                <Phone size={16} color="#45C9FF" aria-hidden="true" />
                <span>
                  {FOOTER_DATA.phoneLabel} {FOOTER_DATA.phoneDisplay}
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{SITE_META.copyright}</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="scroll-top-btn"
            aria-label="Scroll to Top"
          >
            <span>Scroll to Top</span>
            <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
