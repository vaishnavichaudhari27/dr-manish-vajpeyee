import { useState } from 'react';
import {
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Star,
} from 'lucide-react';
import { GOOGLE_REVIEWS_DATA, SITE_META } from '../data/siteData';
import { Link } from '../context/RouterContext';
import TiltGlassCard from './TiltGlassCard';

export default function TestimonialsSection() {
  const reviews = GOOGLE_REVIEWS_DATA.reviews;
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  return (
    <section className="reviews-section-ref" id="reviews">
      <div className="container">
        {/* Healing Minds, Transforming Lives Banner */}
        <div className="healing-banner reveal-up">
          <div className="healing-banner-visual" aria-hidden="true">
            <div className="healing-banner-glow" />
          </div>
          <div className="healing-banner-content">
            <h2 className="healing-banner-title">
              “Healing Minds,
              <br />
              Transforming Lives”
            </h2>
            <Link to={SITE_META.contactUrl} className="healing-banner-btn">
              <CalendarCheck size={17} color="#0759D8" aria-hidden="true" />
              <span>Make An Appointment</span>
            </Link>
          </div>
        </div>

        {/* What Our Patients Say Header */}
        <div className="reviews-header-row reveal-up">
          <div className="reviews-title-group">
            <h2 className="section-heading">What Our Patients Say</h2>
            <span className="reviews-title-line" aria-hidden="true" />
          </div>

          <div className="reviews-google-badge-row">
            <a
              href={GOOGLE_REVIEWS_DATA.googleReviewPageUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Reviews"
            >
              <img
                src={GOOGLE_REVIEWS_DATA.googleBadgeImage}
                alt="Google Reviews"
                style={{ height: '38px', width: 'auto', objectFit: 'contain' }}
              />
            </a>
            <div style={{ display: 'flex', gap: '3px' }} aria-label="5 out of 5 stars">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill="#FBBF24" color="#FBBF24" aria-hidden="true" />
              ))}
            </div>
            <a
              href={GOOGLE_REVIEWS_DATA.writeReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ padding: '9px 18px', fontSize: '0.82rem' }}
            >
              <span>Write a review</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Carousel Wrapper */}
        <div className="reviews-carousel-wrap">
          <button
            type="button"
            className="reviews-nav-btn"
            onClick={handlePrev}
            aria-label="Previous review"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="reviews-grid-ref stagger-grid">
            {reviews.map((review, idx) => {
              const isHighlighted = idx === activeIndex;
              return (
                <TiltGlassCard
                  key={review.id}
                  maxTilt={5}
                  className={`review-card-ref stagger-card ${isHighlighted ? 'is-highlighted' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <div className="review-card-top">
                    <img
                      src={review.avatar}
                      alt={`${review.author} profile picture`}
                      width="42"
                      height="42"
                      className="review-avatar"
                    />
                    <div>
                      <p className="review-author">{review.author}</p>
                      <p className="review-verified">
                        <CheckCircle2 size={12} color="#0759D8" aria-hidden="true" />
                        <span>Posted on Google</span>
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '3px', marginBlock: '10px' }}>
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={15} fill="#FBBF24" color="#FBBF24" aria-hidden="true" />
                    ))}
                  </div>

                  <p className="review-text-ref">“{review.text}”</p>
                </TiltGlassCard>
              );
            })}
          </div>

          <button
            type="button"
            className="reviews-nav-btn"
            onClick={handleNext}
            aria-label="Next review"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Carousel Dots */}
        <div className="reviews-dots" role="tablist" aria-label="Select patient review">
          {reviews.map((review, idx) => (
            <button
              key={review.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Review by ${review.author}`}
              className={`reviews-dot ${idx === activeIndex ? 'is-active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
