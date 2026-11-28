import { Building2, Clock, MapPin, Phone, Video } from 'lucide-react';
import { CLINIC_LOCATIONS } from '../data/siteData';
import TiltGlassCard from './TiltGlassCard';

export default function ClinicLocations() {
  return (
    <section className="locations-section" aria-label="Consultation Locations">
      <div className="container">
        <div className="locations-heading-wrap reveal-up">
          <span className="locations-line" aria-hidden="true" />
          <h2 className="locations-section-title">Consultation Locations</h2>
          <span className="locations-line" aria-hidden="true" />
        </div>

        <div className="locations-grid stagger-grid">
          {CLINIC_LOCATIONS.map((clinic) => (
            <TiltGlassCard key={clinic.id} className="clinic-card-ref stagger-card" maxTilt={6}>
              <div className="clinic-card-header">
                <img
                  src={clinic.image}
                  alt={clinic.name}
                  loading="lazy"
                  className="clinic-header-photo"
                />
                <div className="clinic-badge-pill">
                  <Building2 size={16} color="#45C9FF" aria-hidden="true" />
                </div>
              </div>

              <div className="clinic-card-body">
                <div className="clinic-title-row">
                  <MapPin size={18} color="#45C9FF" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                  <h3 className="clinic-name-ref">{clinic.name}</h3>
                </div>

                <div className="clinic-timing-row">
                  <Clock size={15} color="#45C9FF" style={{ flexShrink: 0 }} aria-hidden="true" />
                  <span>{clinic.timing}</span>
                </div>

                <div className="clinic-note-row">
                  <Video size={14} color="#8EA8FF" style={{ flexShrink: 0 }} aria-hidden="true" />
                  <span>{clinic.note}</span>
                </div>

                <a href={clinic.phoneHref} className="clinic-phone-pill">
                  <Phone size={16} color="#0759D8" aria-hidden="true" />
                  <span>{clinic.phoneDisplay}</span>
                </a>
              </div>
            </TiltGlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
