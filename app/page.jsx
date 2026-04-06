import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'Emebet Dental Clinic – Your Smile, Our Priority',
  description: 'Professional dental care in Addis Ababa since 1991 E.C. Book appointments for teeth cleaning, implants, orthodontics and more.',
};

const services = [
  { icon: 'fas fa-teeth', title: 'Teeth Cleaning & Whitening', desc: 'Professional scaling, polishing, and whitening for a brighter, healthier smile you\'ll love to show off.', price: 'Starting from 500 ETB' },
  { icon: 'fas fa-tooth', title: 'Dental Implants', desc: 'Permanent, natural-looking tooth replacement solutions using state-of-the-art implant technology.', price: 'Starting from 8,000 ETB' },
  { icon: 'fas fa-align-center', title: 'Braces & Orthodontics', desc: 'Metal, ceramic, and clear aligner options to straighten your teeth and achieve perfect bite alignment.', price: 'Starting from 12,000 ETB' },
  { icon: 'fas fa-syringe', title: 'Root Canal Treatment', desc: 'Gentle, pain-free root canal procedures to save infected teeth and relieve dental pain effectively.', price: 'Starting from 2,500 ETB' },
  { icon: 'fas fa-magic', title: 'Cosmetic Dentistry', desc: 'Veneers, bonding, and complete smile makeovers designed to give you the confidence you deserve.', price: 'Starting from 3,000 ETB' },
  { icon: 'fas fa-child', title: 'Pediatric Dentistry', desc: 'Child-friendly dental care in a fun, comfortable setting to build lifelong healthy habits early on.', price: 'Starting from 400 ETB' },
];

const whyFeatures = [
  { icon: 'fas fa-user-md', title: 'Highly Qualified Professionals', desc: 'Our team of 5 specialists brings decades of combined experience across all dental disciplines.' },
  { icon: 'fas fa-microscope', title: 'Modern Equipment & Technology', desc: 'We invest in the latest dental technology to ensure precise, comfortable, and efficient treatments.' },
  { icon: 'fas fa-hand-holding-heart', title: 'Patient-Centered Care', desc: 'We listen, we understand, and we tailor every treatment to your unique needs and preferences.' },
  { icon: 'fas fa-lock', title: 'Full Confidentiality', desc: 'Your health information is treated with the strictest privacy and professional ethics.' },
];

const testimonials = [
  { stars: 5, text: '"The best dental experience I\'ve ever had! The clinic is incredibly clean, the staff is so friendly, and Dr. Emebet is amazing. My teeth feel and look fantastic!"', initials: 'AT', name: 'Abeba Tadesse', role: 'Teeth Whitening Patient' },
  { stars: 5, text: '"I was terrified of dentists, but the team here made me feel completely at ease. My implant procedure was painless and the result is indistinguishable from a natural tooth."', initials: 'YM', name: 'Yohannes Mekonnen', role: 'Dental Implant Patient' },
  { stars: 4.5, text: '"Brought my children here for the first time and they loved it! The pediatric dentist is so patient and gentle. We\'ve found our family dentist for life."', initials: 'SK', name: 'Sara Kebede', role: 'Family Patient' },
];

const team = [
  { name: 'Dr. Emebet Tadesse', specialty: 'Founder & General Dentist', desc: '25+ years of clinical experience. Pioneer of modern dental care in Addis Ababa.' },
  { name: 'Dr. Yonas Haile', specialty: 'Orthodontist', desc: 'Specialist in braces, clear aligners, and corrective jaw treatments.' },
  { name: 'Dr. Sara Bekele', specialty: 'Cosmetic Dentist', desc: 'Expert in veneers, smile makeovers, and aesthetic dental treatments.' },
  { name: 'Dr. Dawit Girma', specialty: 'Oral Surgeon', desc: 'Specialist in implants, extractions, and complex oral surgery procedures.' },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="hero" id="home">
        <div className="hero-orb-2"></div>
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <div className="hero-badge">
                <i className="fas fa-shield-heart"></i> Trusted Dental Care Since 1991 E.C.
              </div>
              <h1 className="hero-title">
                Your Perfect<br />
                <span>Smile Starts</span><br />
                Right Here
              </h1>
              <p className="hero-subtitle">
                Professional, compassionate dental care in the heart of Addis Ababa.
                Modern equipment, experienced doctors, and a warm environment built around your comfort.
              </p>
              <div className="hero-actions">
                <Link href="/appointment" className="btn btn-primary btn-lg">
                  <i className="fas fa-calendar-check"></i> Book Appointment
                </Link>
                <Link href="/services" className="btn btn-outline-white btn-lg">
                  <i className="fas fa-tooth"></i> Our Services
                </Link>
              </div>
              <div className="hero-stats">
                <div className="hero-stat">
                  <div className="num" data-count="25" data-suffix="+">0+</div>
                  <div className="label">Years Experience</div>
                </div>
                <div className="hero-stat">
                  <div className="num" data-count="5" data-suffix="+">0+</div>
                  <div className="label">Expert Doctors</div>
                </div>
                <div className="hero-stat">
                  <div className="num" data-count="10000" data-suffix="+">0+</div>
                  <div className="label">Happy Patients</div>
                </div>
                <div className="hero-stat">
                  <div className="num" data-count="8" data-suffix="">0</div>
                  <div className="label">Services</div>
                </div>
              </div>
            </div>
            <div className="hero-image-wrapper">
              <Image
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&auto=format&fit=crop&q=80"
                alt="Modern dental clinic"
                className="hero-img-main"
                width={500} height={520}
                style={{ objectFit: 'cover', borderRadius: '20px' }}
                priority
              />
              <div className="hero-card-float card-1">
                <div className="icon"><i className="fas fa-shield-alt"></i></div>
                <div className="info">
                  <div className="val">100% Safe</div>
                  <div className="sub">Sterilized Equipment</div>
                </div>
              </div>
              <div className="hero-card-float card-2">
                <div className="icon"><i className="fas fa-star"></i></div>
                <div className="info">
                  <div className="val">4.9 / 5.0</div>
                  <div className="sub">Patient Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Strip ── */}
      <section className="stats-strip">
        <div className="container">
          <div className="stats-grid">
            {[
              { icon: 'fas fa-calendar-alt', count: 25, suffix: '+', label: 'Years of Excellence' },
              { icon: 'fas fa-user-md',      count: 5,  suffix: '',  label: 'Expert Dentists' },
              { icon: 'fas fa-smile',        count: 10000, suffix: '+', label: 'Smiles Transformed' },
              { icon: 'fas fa-star',         count: 98, suffix: '%', label: 'Satisfaction Rate' },
            ].map(({ icon, count, suffix, label }) => (
              <div className="stat-item fade-in" key={label}>
                <i className={icon}></i>
                <div className="num" data-count={count} data-suffix={suffix}>0{suffix}</div>
                <div className="label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services Preview ── */}
      <section className="section-padding">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag fade-in"><i className="fas fa-tooth"></i> What We Offer</span>
            <h2 className="section-title fade-in">Comprehensive Dental Services</h2>
            <div className="divider fade-in"><span className="divider-inner"></span></div>
            <p className="section-subtitle fade-in">From routine cleanings to advanced cosmetic treatments, we provide complete dental care for every member of your family.</p>
          </div>
          <div className="services-grid">
            {services.map(({ icon, title, desc, price }) => (
              <div className="service-card fade-in" key={title}>
                <div className="service-icon"><i className={icon}></i></div>
                <h3>{title}</h3>
                <p>{desc}</p>
                <div className="service-price">{price}</div>
                <Link href="/services" className="service-link">
                  Learn more <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-3">
            <Link href="/services" className="btn btn-outline">
              View All Services <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="section-padding why-us">
        <div className="container">
          <div className="why-grid" style={{ alignItems: 'center' }}>
            <div className="why-img-wrapper fade-in">
              <Image
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&auto=format&fit=crop&q=80"
                alt="Dentist treating patient"
                className="why-img-main"
                width={500} height={500}
                style={{ objectFit: 'cover', borderRadius: '20px' }}
              />
              <div className="why-badge-float">
                <div className="big">25+</div>
                <div className="small">Years of<br />Excellence</div>
              </div>
            </div>
            <div className="why-content fade-in">
              <span className="section-tag"><i className="fas fa-heart"></i> Why Choose Us</span>
              <h2 className="section-title">We Put Your Smile &amp; Comfort First</h2>
              <div className="divider divider-left"></div>
              <p className="mt-2">At Emebet Dental Clinic, we believe everyone deserves a healthy, beautiful smile. Our team combines years of clinical expertise with genuine compassion to deliver exceptional care in a welcoming environment.</p>
              <div className="why-features">
                {whyFeatures.map(({ icon, title, desc }) => (
                  <div className="why-feature fade-in" key={title}>
                    <div className="why-feature-icon"><i className={icon}></i></div>
                    <div>
                      <h4>{title}</h4>
                      <p>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/about" className="btn btn-primary mt-3">
                Learn About Us <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="section-padding" style={{ background: 'var(--light-gray)' }}>
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag fade-in"><i className="fas fa-star"></i> Patient Reviews</span>
            <h2 className="section-title fade-in">What Our Patients Say</h2>
            <div className="divider fade-in"><span className="divider-inner"></span></div>
            <p className="section-subtitle fade-in">Real stories from real patients who trust us with their smiles.</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map(({ stars, text, initials, name, role }) => (
              <div className="testimonial-card fade-in" key={name}>
                <div className="stars">
                  {Array.from({ length: 5 }, (_, i) => (
                    <i key={i} className={i < Math.floor(stars) ? 'fas fa-star' : stars % 1 ? 'fas fa-star-half-alt' : 'far fa-star'}></i>
                  ))}
                </div>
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
          <div className="text-center mt-3">
            <Link href="/testimonials" className="btn btn-outline">
              Read All Reviews <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Team Preview ── */}
      <section className="section-padding">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag fade-in"><i className="fas fa-user-md"></i> Meet The Team</span>
            <h2 className="section-title fade-in">Our Expert Dentists</h2>
            <div className="divider fade-in"><span className="divider-inner"></span></div>
            <p className="section-subtitle fade-in">Highly trained, compassionate professionals dedicated to your dental health.</p>
          </div>
          <div className="team-grid">
            {team.map(({ name, specialty, desc }) => (
              <div className="team-card fade-in" key={name}>
                <div className="team-img-placeholder"><i className="fas fa-user-md"></i></div>
                <div className="team-body">
                  <h3>{name}</h3>
                  <div className="specialty">{specialty}</div>
                  <p>{desc}</p>
                  <div className="team-socials">
                    <a href="#"><i className="fab fa-linkedin-in"></i></a>
                    <a href="#"><i className="fab fa-twitter"></i></a>
                    <a href="#"><i className="fas fa-envelope"></i></a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-3">
            <Link href="/about" className="btn btn-outline">
              Meet All Doctors <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="cta-banner">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <span className="section-tag" style={{ background: 'rgba(125,211,252,0.12)', borderColor: 'rgba(125,211,252,0.25)', color: '#7DD3FC', marginBottom: '24px', display: 'inline-flex' }}>
            <i className="fas fa-calendar-check"></i> Get Started Today
          </span>
          <h2>Ready for a Healthier, More Beautiful Smile?</h2>
          <p>Book your appointment today and take the first step toward the smile you&apos;ve always wanted. New patients are always welcome!</p>
          <div className="cta-actions">
            <Link href="/appointment" className="btn btn-white btn-lg">
              <i className="fas fa-calendar-check"></i> Book Appointment
            </Link>
            <a href="tel:+251911234567" className="btn btn-outline-white btn-lg">
              <i className="fas fa-phone"></i> Call Us Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
