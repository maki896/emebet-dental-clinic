'use client';
import { useState } from 'react';
import Link from 'next/link';

const reviews = [
  { stars: 5, text: '"The best dental experience I\'ve ever had in Addis Ababa! The clinic is spotlessly clean, the staff incredibly warm and welcoming, and Dr. Emebet is simply amazing. My teeth feel and look fantastic after the cleaning and whitening session!"', initials: 'AT', name: 'Abeba Tadesse', role: 'Teeth Cleaning & Whitening · 2 months ago', rating: '5', service: 'cleaning' },
  { stars: 5, text: '"I had been terrified of dentists for years, but the team here completely changed my perspective. My implant procedure was virtually painless and the result is indistinguishable from a natural tooth. Dr. Dawit is a true professional!"', initials: 'YM', name: 'Yohannes Mekonnen', role: 'Dental Implant · 3 months ago', rating: '5', service: 'implants' },
  { stars: 5, text: '"Dr. Yonas is a miracle worker! After 14 months of braces treatment, my teeth are perfectly straight and my confidence has completely transformed. The monthly check-up process was always smooth and comfortable."', initials: 'HG', name: 'Hana Girma', role: 'Orthodontic Braces · 1 month ago', rating: '5', service: 'orthodontics' },
  { stars: 5, text: '"I brought my 4-year-old son for his first dental visit and was so impressed! Dr. Hana is so gentle and patient with children. My son actually asked when he can go back — that says it all. Highly recommended for families!"', initials: 'MK', name: 'Meron Kebede', role: 'Pediatric Dentistry · 3 weeks ago', rating: '5', service: 'cleaning' },
  { stars: 5, text: '"Dr. Sara gave me the smile I always dreamed of! I got 8 porcelain veneers and the result is absolutely stunning — natural, bright, and perfectly shaped. The entire process was explained clearly and the clinic\'s technology is top-notch."', initials: 'LB', name: 'Liya Bekele', role: 'Porcelain Veneers · 5 months ago', rating: '5', service: 'cosmetic' },
  { stars: 4, text: '"Great clinic overall. The staff are very professional and the equipment looks modern and clean. I had a root canal done and it was much less painful than I expected. Waiting time could be slightly shorter but the quality of care is excellent."', initials: 'DH', name: 'Daniel Haile', role: 'Root Canal Treatment · 4 months ago', rating: '4', service: 'implants' },
  { stars: 5, text: '"I\'ve been coming to Emebet Dental Clinic for 5 years now. The consistency in quality and care is remarkable. Dr. Emebet personally checks in on long-term patients. The clinic truly feels like family. Will never go anywhere else."', initials: 'ST', name: 'Selam Tesfaye', role: 'Regular Patient · 1 week ago', rating: '5', service: 'cleaning' },
  { stars: 5, text: '"Came in for an emergency tooth extraction after intense pain over the weekend. Dr. Dawit saw me within an hour of calling and handled the procedure expertly. Pain relief was immediate. Incredible service, especially for an emergency situation!"', initials: 'BW', name: 'Biruk Wolde', role: 'Emergency Extraction · 2 weeks ago', rating: '5', service: 'cosmetic' },
  { stars: 5, text: '"The clinic environment is clean, calming, and professional. Every single staff member was friendly and made me feel valued. My clear aligner treatment is going perfectly — halfway through and already seeing amazing results. 100% recommend!"', initials: 'FA', name: 'Feven Alemu', role: 'Clear Aligners · 6 months ago', rating: '5', service: 'orthodontics' },
];

const filterButtons = [
  { key: 'all', label: 'All Reviews' },
  { key: '5', label: '5 Stars' },
  { key: '4', label: '4 Stars' },
  { key: 'implants', label: 'Implants' },
  { key: 'cleaning', label: 'Cleaning' },
  { key: 'orthodontics', label: 'Orthodontics' },
  { key: 'cosmetic', label: 'Cosmetic' },
];

const ratingBars = [
  { label: '5 ⭐', pct: 82, width: '82%' },
  { label: '4 ⭐', pct: 12, width: '12%' },
  { label: '3 ⭐', pct: 4,  width: '4%'  },
  { label: '2 ⭐', pct: 1,  width: '1%'  },
  { label: '1 ⭐', pct: 1,  width: '1%'  },
];

function Stars({ count }) {
  return (
    <div className="stars">
      {Array.from({ length: 5 }, (_, i) => (
        <i key={i} className={i < count ? 'fas fa-star' : 'far fa-star'}></i>
      ))}
    </div>
  );
}

export default function TestimonialsPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = reviews.filter((r) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === '5' || activeFilter === '4') return r.rating === activeFilter;
    return r.service === activeFilter;
  });

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <h1>Patient Reviews</h1>
          <p>Real stories from real patients who trust us with their smiles</p>
          <nav className="breadcrumb">
            <Link href="/">Home</Link>
            <span><i className="fas fa-chevron-right"></i></span>
            <span className="current">Reviews</span>
          </nav>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">

          {/* Rating Summary */}
          <div className="rating-summary fade-in">
            <div className="rating-big">
              <div className="score">4.9</div>
              <div className="stars">
                <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
                <i className="fas fa-star"></i><i className="fas fa-star-half-alt"></i>
              </div>
              <div className="total">Based on 350+ reviews</div>
              <div style={{ marginTop: '12px', fontSize: '0.78rem', color: 'var(--gray)' }}>
                <i className="fab fa-google" style={{ color: '#4285F4' }}></i> Google &nbsp;|&nbsp;
                <i className="fab fa-facebook" style={{ color: '#1877F2' }}></i> Facebook
              </div>
              <div style={{ marginTop: '20px', display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
                {[['98%','Would Recommend'],['10,000+','Patients Served'],['25+','Years Trusted']].map(([val, lbl]) => (
                  <div key={lbl} style={{ textAlign: 'center' }}>
                    <div style={{ fontFamily: '\'Poppins\',sans-serif', fontWeight: 700, fontSize: '1.4rem', color: 'var(--primary)' }}>{val}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--gray)' }}>{lbl}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rating-bars">
              {ratingBars.map(({ label, width }) => (
                <div className="rating-bar-row" key={label}>
                  <span className="lbl">{label}</span>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width }}></div>
                  </div>
                  <span className="pct">{width}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Filter */}
          <div className="reviews-filter fade-in">
            {filterButtons.map(({ key, label }) => (
              <button
                key={key}
                className={`filter-btn${activeFilter === key ? ' active' : ''}`}
                onClick={() => setActiveFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Reviews Grid */}
          <div className="testimonials-grid">
            {filtered.map(({ stars, text, initials, name, role }) => (
              <div className="testimonial-card fade-in" key={name}>
                <Stars count={stars} />
                <p className="testimonial-text">{text}</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{initials}</div>
                  <div className="author-info">
                    <div className="name">{name}</div>
                    <div className="role">{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="section-padding" style={{ background: 'var(--light-gray)' }}>
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag fade-in"><i className="fas fa-heart"></i> Featured Stories</span>
            <h2 className="section-title fade-in">Life-Changing Success Stories</h2>
            <div className="divider fade-in"><span className="divider-inner"></span></div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '28px' }}>
            {[
              { months: '18', unit: 'Months', text: '"After 18 months of braces with Dr. Yonas, my teeth are perfect. I was self-conscious about my smile for 20 years — now I can\'t stop smiling. Worth every moment and every birr invested!"', initials: 'TG', name: 'Tigist Gebre', role: 'Orthodontic Patient', grad: 'linear-gradient(135deg,var(--primary),var(--primary-light))' },
              { months: '3', unit: 'Implants', text: '"I lost three teeth in an accident. Dr. Dawit placed three implants and the results are flawless. Eating and speaking comfortably again has truly changed my life. The clinic\'s professionalism gave me back my confidence."', initials: 'AM', name: 'Addisu Mulugeta', role: 'Dental Implant Patient', grad: 'linear-gradient(135deg,var(--primary-dark),var(--primary))' },
            ].map(({ months, unit, text, initials, name, role, grad }) => (
              <div key={name} className="fade-in" style={{ background: 'var(--white)', borderRadius: '20px', overflow: 'hidden', boxShadow: 'var(--shadow)', display: 'grid', gridTemplateColumns: 'auto 1fr' }}>
                <div style={{ width: '120px', background: grad, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', padding: '20px', textAlign: 'center' }}>
                  <i className="fas fa-quote-left" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '2rem', marginBottom: '8px' }}></i>
                  <div style={{ fontFamily: '\'Poppins\',sans-serif', fontWeight: 800, fontSize: '2rem', color: 'white', lineHeight: 1 }}>{months}</div>
                  <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{unit}</div>
                </div>
                <div style={{ padding: '24px' }}>
                  <div className="stars" style={{ marginBottom: '10px' }}>
                    {[1,2,3,4,5].map(i => <i key={i} className="fas fa-star"></i>)}
                  </div>
                  <p style={{ fontStyle: 'italic', fontSize: '0.9rem', marginBottom: '14px' }}>{text}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '0.85rem' }}>{initials}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--dark)' }}>{name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--gray)' }}>{role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leave a Review CTA */}
      <section className="section-padding" style={{ padding: '60px 0' }}>
        <div className="container">
          <div style={{ background: 'linear-gradient(135deg,var(--primary),var(--primary-light))', borderRadius: '20px', padding: '56px 48px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '-60px', right: '-60px', width: '200px', height: '200px', background: 'rgba(255,255,255,0.06)', borderRadius: '50%' }}></div>
            <div style={{ position: 'absolute', bottom: '-40px', left: '-40px', width: '150px', height: '150px', background: 'rgba(255,255,255,0.06)', borderRadius: '50%' }}></div>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ fontSize: '3rem', marginBottom: '16px' }}>⭐</div>
              <h2 style={{ color: 'white', marginBottom: '12px' }}>Had a Great Experience?</h2>
              <p style={{ color: 'rgba(255,255,255,0.85)', marginBottom: '28px', maxWidth: '520px', margin: '0 auto 28px' }}>Your review helps other patients find quality dental care. Share your experience with us on Google or Facebook!</p>
              <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <a href="#" className="btn btn-white"><i className="fab fa-google" style={{ color: '#4285F4' }}></i> Review on Google</a>
                <a href="#" className="btn btn-outline-white"><i className="fab fa-facebook" style={{ color: 'white' }}></i> Review on Facebook</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
