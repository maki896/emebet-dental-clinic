import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'About Us',
  description: 'About Emebet Dental Clinic – our history, mission, vision, and team of expert dentists in Addis Ababa, Ethiopia.',
};

const values = [
  { icon: 'fas fa-award', title: 'Excellence', desc: 'We pursue the highest standards in clinical care, continuously upgrading our skills and equipment to deliver outstanding outcomes.' },
  { icon: 'fas fa-heart', title: 'Compassion', desc: 'Every patient is treated as family. We listen attentively, respond empathetically, and go beyond expectations to ease dental anxiety.' },
  { icon: 'fas fa-lock', title: 'Confidentiality', desc: 'Patient privacy is sacred to us. All health records, treatment details, and personal information are protected with strict confidentiality.' },
  { icon: 'fas fa-microscope', title: 'Innovation', desc: 'We embrace modern dental technology and evidence-based practices to provide treatments that are safer, faster, and more comfortable.' },
  { icon: 'fas fa-users', title: 'Respect', desc: 'Every patient, regardless of background, deserves dignity and respect. We honor cultural diversity and treat all with equal care.' },
  { icon: 'fas fa-check-double', title: 'Integrity', desc: 'We are transparent about diagnoses and treatment costs. We never recommend unnecessary procedures and always act in our patients\' best interests.' },
];

const team = [
  { name: 'Dr. Emebet Tadesse', specialty: 'Founder & General Dentist', desc: 'BDS, MDS – Addis Ababa University. 25+ years of clinical excellence. Pioneer of modern dentistry in Addis Ababa.', grad1: '#0077B6', grad2: '#00B4D8' },
  { name: 'Dr. Yonas Haile', specialty: 'Orthodontist', desc: 'MDS Orthodontics – University of Gondar. Specialist in complex bite correction and smile alignment treatments.', grad1: '#005F8A', grad2: '#0077B6' },
  { name: 'Dr. Sara Bekele', specialty: 'Cosmetic Dentist', desc: 'BDS – Jimma University. Certified cosmetic dentist with international training in aesthetic procedures and smile design.', grad1: '#00B4D8', grad2: '#90E0EF' },
  { name: 'Dr. Dawit Girma', specialty: 'Oral & Maxillofacial Surgeon', desc: 'MDS Oral Surgery – AAU. Expert in complex extractions, implant surgery, and oral reconstruction procedures.', grad1: '#1A2B3C', grad2: '#0077B6' },
];

const timeline = [
  { year: '1991 E.C. (1998 G.C.)', title: 'Clinic Founded', desc: 'Dr. Emebet Tadesse opens the doors of Emebet Dental Clinic with a small team and a big vision for quality dental care in Addis Ababa.' },
  { year: '2003 E.C.', title: 'First Expansion', desc: 'Expanded to a larger facility and added three specialist dentists, introducing orthodontics and oral surgery to the clinic.' },
  { year: '2010 E.C.', title: 'Modern Equipment Upgrade', desc: 'Invested in digital X-ray systems, 3D imaging, and modern dental chairs — positioning the clinic at the forefront of Ethiopian dental technology.' },
  { year: '2015 E.C.', title: '5,000 Patients Milestone', desc: 'Celebrated serving over 5,000 patients with a 98% satisfaction rating, receiving recognition from the Ethiopian Dental Association.' },
  { year: '2024 – Present', title: 'New Chapter & Online Presence', desc: 'Moved to the Menarol Building facility, launched online appointment booking, and expanded to serve over 10,000 patients and counting.' },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <h1>About Our Clinic</h1>
          <p>Two decades of trusted dental care and thousands of transformed smiles</p>
          <nav className="breadcrumb">
            <Link href="/">Home</Link>
            <span><i className="fas fa-chevron-right"></i></span>
            <span className="current">About Us</span>
          </nav>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding about-story">
        <div className="container">
          <div className="about-grid">
            <div className="about-img-stack fade-in">
              <Image
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&auto=format&fit=crop&q=80"
                alt="Emebet Dental Clinic"
                className="about-img-main"
                width={500} height={460}
                style={{ objectFit: 'cover', borderRadius: '20px' }}
              />
              <Image
                src="https://images.unsplash.com/photo-1629909615184-74f495363b67?w=400&auto=format&fit=crop&q=80"
                alt="Dental equipment"
                className="about-img-secondary"
                width={200} height={200}
                style={{ objectFit: 'cover' }}
              />
              <div className="about-badge">
                <div className="big">1991</div>
                <div className="small">E.C.<br />Founded</div>
              </div>
            </div>
            <div className="about-content fade-in">
              <span className="section-tag"><i className="fas fa-history"></i> Our Story</span>
              <h2 className="section-title">Built on Passion, Driven by Excellence</h2>
              <div className="divider divider-left"></div>
              <p className="mt-2">Emebet Dental Clinic was founded in 1991 E.C. by Dr. Emebet Tadesse with a simple but powerful vision: to provide every Ethiopian the access to high-quality, affordable dental care delivered with compassion and respect.</p>
              <p>Starting as a small practice in Addis Ababa, the clinic grew rapidly as word spread about the exceptional care provided. Dr. Emebet&apos;s dedication to staying current with the latest dental advances meant patients always received treatments backed by modern science and technology.</p>
              <p>Today, Emebet Dental Clinic operates from a state-of-the-art facility in the Menarol Building on Bole Road, serving thousands of patients annually with a team of five specialist dentists covering every area of modern dentistry.</p>
              <div className="about-highlights">
                {[
                  { count: 25, suffix: '+', label: 'Years Experience' },
                  { count: 5,  suffix: '',  label: 'Specialists' },
                  { count: 10000, suffix: '+', label: 'Patients Served' },
                  { count: 98, suffix: '%', label: 'Satisfaction Rate' },
                ].map(({ count, suffix, label }) => (
                  <div className="about-highlight" key={label}>
                    <div className="num" data-count={count} data-suffix={suffix}>0{suffix}</div>
                    <div className="label">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding" style={{ background: 'var(--light-gray)' }}>
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag fade-in"><i className="fas fa-bullseye"></i> Our Purpose</span>
            <h2 className="section-title fade-in">Mission &amp; Vision</h2>
            <div className="divider fade-in"><span className="divider-inner"></span></div>
          </div>
          <div className="mv-grid">
            <div className="mv-card fade-in">
              <div className="mv-icon"><i className="fas fa-bullseye"></i></div>
              <h3>Our Mission</h3>
              <p>To deliver exceptional dental care that improves the oral health and overall wellbeing of our patients. We are committed to providing evidence-based treatments in a compassionate, respectful, and confidential environment — making every patient feel safe, valued, and heard.</p>
              <p>We believe that great dental health is not a luxury — it is a right. We strive to make quality dental care accessible to every member of our community.</p>
            </div>
            <div className="mv-card fade-in">
              <div className="mv-icon"><i className="fas fa-eye"></i></div>
              <h3>Our Vision</h3>
              <p>To be Ethiopia&apos;s most trusted and innovative dental healthcare provider, recognized for clinical excellence, patient-centered care, and a commitment to transforming smiles and lives across Addis Ababa and beyond.</p>
              <p>We envision a future where advanced dental care is available to all Ethiopians, powered by cutting-edge technology and delivered by the most skilled, compassionate professionals in the field.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag fade-in"><i className="fas fa-award"></i> What We Stand For</span>
            <h2 className="section-title fade-in">Our Core Values</h2>
            <div className="divider fade-in"><span className="divider-inner"></span></div>
          </div>
          <div className="values-grid">
            {values.map(({ icon, title, desc }) => (
              <div className="value-card fade-in" key={title}>
                <div className="value-icon"><i className={icon}></i></div>
                <h4>{title}</h4>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding" style={{ background: 'var(--light-gray)' }}>
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag fade-in"><i className="fas fa-user-md"></i> Meet the Doctors</span>
            <h2 className="section-title fade-in">Our Expert Team</h2>
            <div className="divider fade-in"><span className="divider-inner"></span></div>
            <p className="section-subtitle fade-in">Meet the passionate dental professionals dedicated to giving you the smile you deserve.</p>
          </div>
          <div className="team-grid">
            {team.map(({ name, specialty, desc, grad1, grad2 }) => (
              <div className="team-card fade-in" key={name}>
                <div className="team-img-placeholder" style={{ background: `linear-gradient(135deg,${grad1},${grad2})` }}>
                  <i className="fas fa-user-md"></i>
                </div>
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
            {/* 5th doctor centered */}
            <div className="team-card fade-in" style={{ gridColumn: '1 / -1', maxWidth: '280px', margin: '0 auto' }}>
              <div className="team-img-placeholder" style={{ background: 'linear-gradient(135deg,#0077B6,#005F8A)' }}>
                <i className="fas fa-user-md"></i>
              </div>
              <div className="team-body">
                <h3>Dr. Hana Bekele</h3>
                <div className="specialty">Pediatric Dentist</div>
                <p>BDS Pediatric Dentistry. Specialist in creating positive dental experiences for children aged 2–18.</p>
                <div className="team-socials">
                  <a href="#"><i className="fab fa-linkedin-in"></i></a>
                  <a href="#"><i className="fab fa-twitter"></i></a>
                  <a href="#"><i className="fas fa-envelope"></i></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag fade-in"><i className="fas fa-flag"></i> Our Journey</span>
            <h2 className="section-title fade-in">Milestones &amp; Achievements</h2>
            <div className="divider fade-in"><span className="divider-inner"></span></div>
          </div>
          <div style={{ maxWidth: '700px', margin: '0 auto', position: 'relative', paddingLeft: '36px', borderLeft: '3px solid var(--accent)' }}>
            {timeline.map(({ year, title, desc }, i) => (
              <div key={year} className="fade-in" style={{ marginBottom: '36px', position: 'relative' }}>
                <div style={{ position: 'absolute', left: '-48px', top: '2px', width: '26px', height: '26px', background: i === timeline.length - 1 ? 'var(--primary-light)' : 'var(--primary)', borderRadius: '50%', border: '3px solid var(--white)', boxShadow: `0 0 0 3px ${i === timeline.length - 1 ? 'var(--primary-light)' : 'var(--primary)'}` }}></div>
                <div style={{ fontFamily: '\'Poppins\',sans-serif', fontWeight: 700, color: 'var(--primary)', fontSize: '0.9rem', marginBottom: '4px' }}>{year}</div>
                <h4 style={{ marginBottom: '6px', fontSize: '1rem' }}>{title}</h4>
                <p style={{ fontSize: '0.875rem' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <div className="container">
          <h2>Join Thousands of Happy Patients</h2>
          <p>Experience the Emebet difference. Our team is ready to give you the smile and the care you deserve.</p>
          <div className="cta-actions">
            <Link href="/appointment" className="btn btn-white btn-lg"><i className="fas fa-calendar-check"></i> Book Appointment</Link>
            <Link href="/contact" className="btn btn-outline-white btn-lg"><i className="fas fa-phone"></i> Get in Touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
