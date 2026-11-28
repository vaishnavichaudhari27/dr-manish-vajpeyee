import { useEffect, useState } from 'react';
import {
  Phone,
  Mail,
  ChevronDown,
  Menu,
  X,
  CalendarCheck,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../data/siteData';
import { Link } from '../context/RouterContext';
import { normalizePath, useRouter } from '../context/routerUtils';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const { path } = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isNavItemActive = (item) => {
    const target = normalizePath(item.href);
    if (path === target) return true;
    if (item.dropdown) {
      return item.dropdown.some((sub) => normalizePath(sub.href) === path);
    }
    return false;
  };

  return (
    <header className="site-header">
      {/* Top Utility Bar */}
      <div className="top-utility-bar">
        <div className="container top-utility-inner">
          <div className="top-utility-contacts">
            <a href={SITE_META.primaryPhoneHref} className="top-utility-link">
              <Phone size={13} color="#45C9FF" aria-hidden="true" />
              <span>Phone No.: {SITE_META.primaryPhoneDisplay}</span>
            </a>
            <span className="top-utility-sep" aria-hidden="true">|</span>
            <a href={SITE_META.emailHref} className="top-utility-link">
              <Mail size={13} color="#45C9FF" aria-hidden="true" />
              <span>Email: {SITE_META.email}</span>
            </a>
          </div>
          <div className="top-utility-notice">
            <Sparkles size={13} color="#45C9FF" aria-hidden="true" />
            <span>{SITE_META.topNotice}</span>
          </div>
        </div>
      </div>

      {/* Floating Glass Navbar */}
      <div className={`nav-bar-wrap ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container">
          <nav className="nav-pill" aria-label="Main navigation">
            <Link to={SITE_META.homeUrl} className="nav-logo" aria-label="Dr. Manish Bajpayee Home">
              <img
                src={SITE_META.logoUrl}
                alt="Dr Manish Bajpayee logo"
                width="230"
                height="31"
              />
            </Link>

            <ul className="nav-links">
              {NAV_LINKS.map((item) => {
                const active = isNavItemActive(item);
                return (
                  <li key={item.label} className="nav-item">
                    <Link
                      to={item.href}
                      className={`nav-link ${active ? 'is-active' : ''}`}
                      aria-haspopup={item.dropdown ? 'true' : undefined}
                    >
                      <span>{item.label}</span>
                      {item.dropdown && <ChevronDown size={15} aria-hidden="true" />}
                    </Link>

                    {item.dropdown && (
                      <div className="nav-dropdown" role="menu">
                        {item.dropdown.map((sub) => (
                          <Link
                            key={sub.href}
                            to={sub.href}
                            className={`nav-dropdown-link ${normalizePath(sub.href) === path ? 'is-active' : ''}`}
                            role="menuitem"
                          >
                            <span>{sub.label}</span>
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="nav-actions">
              <Link to={SITE_META.contactUrl} className="btn-primary nav-cta-btn">
                <CalendarCheck size={16} aria-hidden="true" />
                <span>Make An Appointment</span>
              </Link>
              <button
                type="button"
                className="mobile-menu-btn"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((prev) => !prev)}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </nav>

          {/* Mobile Drawer */}
          <div className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`}>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  {item.dropdown ? (
                    <div>
                      <button
                        type="button"
                        className={`nav-link ${isNavItemActive(item) ? 'is-active' : ''}`}
                        style={{ width: '100%', justifyContent: 'space-between' }}
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          size={16}
                          style={{
                            transform: mobileServicesOpen ? 'rotate(180deg)' : 'none',
                            transition: 'transform 0.2s ease',
                          }}
                        />
                      </button>
                      {mobileServicesOpen && (
                        <div style={{ paddingLeft: '14px', display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '4px' }}>
                          {item.dropdown.map((sub) => (
                            <Link
                              key={sub.href}
                              to={sub.href}
                              className={`nav-dropdown-link ${normalizePath(sub.href) === path ? 'is-active' : ''}`}
                              onClick={() => setMobileOpen(false)}
                            >
                              <span>{sub.label}</span>
                              <ArrowUpRight size={13} aria-hidden="true" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      to={item.href}
                      className={`nav-link ${isNavItemActive(item) ? 'is-active' : ''}`}
                      style={{ width: '100%' }}
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
              <li style={{ marginTop: '8px' }}>
                <Link
                  to={SITE_META.contactUrl}
                  className="btn-primary"
                  style={{ width: '100%' }}
                  onClick={() => setMobileOpen(false)}
                >
                  <CalendarCheck size={16} aria-hidden="true" />
                  <span>Make An Appointment</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
