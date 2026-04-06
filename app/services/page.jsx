import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'Our Services',
  description: 'Dental services at Emebet Dental Clinic – teeth cleaning, implants, orthodontics, root canal, cosmetic dentistry and more in Addis Ababa.',
};

const services = [
  {
    img: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=700&auto=format&fit=crop&q=80',
    alt: 'Teeth Cleaning',
    icon: 'fas fa-teeth',
    title: 'Teeth Cleaning & Whitening',
    desc: 'Our professional dental cleaning removes plaque, tartar, and surface stains that regular brushing can\'t reach. Combined with our whitening treatments, you\'ll leave with a brighter, healthier smile.',
    features: ['Professional scaling and polishing', 'In-office teeth whitening (up to 8 shades whiter)', 'Take-home whitening kits available', 'Fluoride treatment included'],
    price: 'From 500 ETB', duration: '45–60 minutes', reverse: false,
  },
  {
    img: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=700&auto=format&fit=crop&q=80',
    alt: 'Dental Implants',
    icon: 'fas fa-tooth',
    title: 'Dental Implants',
    desc: 'Dental implants are the gold standard for replacing missing teeth. They look, feel, and function just like natural teeth, providing a permanent solution that can last a lifetime with proper care.',
    features: ['Titanium implants for permanent durability', 'Single tooth, bridge, and full arch options', '3D imaging for precise placement', 'Minimal recovery time'],
    price: 'From 8,000 ETB', duration: 'Multiple visits', reverse: true,
  },
  {
    img: 'https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?w=700&auto=format&fit=crop&q=80',
    alt: 'Orthodontics',
    icon: 'fas fa-align-center',
    title: 'Braces & Orthodontics',
    desc: 'Whether you need traditional braces or prefer the discreet option of clear aligners, our orthodontist Dr. Yonas Haile will design a personalized treatment plan to give you perfectly aligned teeth.',
    features: ['Metal and ceramic braces', 'Clear invisible aligners', 'Retainers and post-treatment care', 'Treatment for all ages'],
    price: 'From 12,000 ETB', duration: '12–24 months', reverse: false,
  },
  {
    img: 'https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=700&auto=format&fit=crop&q=80',
    alt: 'Root Canal',
    icon: 'fas fa-syringe',
    title: 'Root Canal Treatment',
    desc: 'Modern root canal therapy is virtually painless. We use advanced techniques and anesthesia to remove infected pulp, clean the canal, and seal the tooth — saving it from extraction.',
    features: ['Pain-free procedure with local anesthesia', 'Rotary endodontics technology', 'Same-day treatment available', 'Crown placement if needed'],
    price: 'From 2,500 ETB', duration: '60–90 minutes', reverse: true,
  },
  {
    img: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=700&auto=format&fit=crop&q=80',
    alt: 'Cosmetic Dentistry',
    icon: 'fas fa-magic',
    title: 'Cosmetic Dentistry',
    desc: 'Transform your smile with our comprehensive cosmetic dental services. Dr. Sara Bekele specializes in creating beautiful, natural-looking smiles that boost your confidence and complement your appearance.',
    features: ['Porcelain and composite veneers', 'Dental bonding and contouring', 'Full smile makeover packages', 'Digital smile preview technology'],
    price: 'From 3,000 ETB', duration: '1–3 visits', reverse: false,
  },
  {
    img: 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=700&auto=format&fit=crop&q=80',
    alt: 'Pediatric Dentistry',
    icon: 'fas fa-child',
    title: 'Pediatric Dentistry',
    desc: 'We make dental visits fun and stress-free for children. Our child-friendly environment and gentle approach help build positive dental habits from an early age.',
    features: ['Routine checkups and cleanings', 'Sealants and fluoride treatments', 'Space maintainers for baby teeth', 'Fun, child-friendly environment'],
    price: 'From 400 ETB', duration: '30–45 minutes', reverse: true,
  },
  {
    img: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=700&auto=format&fit=crop&q=80',
    alt: 'Tooth Extraction',
    icon: 'fas fa-procedures',
    title: 'Tooth Extraction',
    desc: 'When a tooth cannot be saved, our oral surgeon Dr. Dawit Girma performs comfortable extractions including wisdom teeth removal, using precise techniques to minimize discomfort and speed healing.',
    features: ['Simple and surgical extractions', 'Wisdom teeth removal', 'Sedation options available', 'Post-extraction care instructions'],
    price: 'From 800 ETB', duration: '30–60 minutes', reverse: false,
  },
  {
    img: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=700&auto=format&fit=crop&q=80',
    alt: 'Emergency Dental Care',
    icon: 'fas fa-ambulance',
    title: 'Emergency Dental Care',
    desc: 'Dental emergencies don\'t wait for convenient times. We offer prompt emergency services for severe toothaches, knocked-out teeth, broken restorations, and other urgent dental issues.',
    features: ['Same-day emergency appointments', 'Immediate pain relief', 'Trauma management', 'Available 6 days a week'],
    price: 'Variable pricing', duration: 'Call +251 911 234 567', reverse: true, emergency: true,
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <h1>Our Dental Services</h1>
          <p>Advanced, comprehensive care for every dental need</p>
          <nav className="breadcrumb">
            <Link href="/">Home</Link>
            <span><i className="fas fa-chevron-right"></i></span>
            <span className="current">Services</span>
          </nav>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag fade-in"><i className="fas fa-teeth"></i> Complete Dental Care</span>
            <h2 className="section-title fade-in">Everything Your Smile Needs</h2>
            <div className="divider fade-in"><span className="divider-inner"></span></div>
            <p className="section-subtitle fade-in">From preventive care to complex restorative treatments, our team of specialists delivers world-class dental services using the latest technology.</p>
          </div>

          {services.map(({ img, alt, icon, title, desc, features, price, duration, reverse, emergency }) => (
            <div
              key={title}
              className="fade-in"
              style={{
                background: 'var(--white)',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: 'var(--shadow)',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                marginBottom: '32px',
                transition: 'var(--transition)',
                border: '1px solid var(--border)',
                direction: reverse ? 'rtl' : 'ltr',
              }}
            >
              <div style={{ overflow: 'hidden', direction: 'ltr' }}>
                <Image
                  src={img}
                  alt={alt}
                  width={600} height={360}
                  style={{ width: '100%', height: '100%', minHeight: '320px', objectFit: 'cover', display: 'block', transition: 'transform 0.5s ease' }}
                />
              </div>
              <div style={{ padding: '44px', display: 'flex', flexDirection: 'column', justifyContent: 'center', direction: 'ltr' }}>
                <div className="service-icon" style={{ marginBottom: '18px' }}><i className={icon}></i></div>
                <h3 style={{ marginBottom: '12px', fontSize: '1.4rem' }}>{title}</h3>
                <p style={{ marginBottom: '18px', fontSize: '0.92rem' }}>{desc}</p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '9px', marginBottom: '22px' }}>
                  {features.map((f) => (
                    <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.875rem', color: 'var(--text)' }}>
                      <span style={{ width: '18px', height: '18px', borderRadius: '50%', background: 'var(--accent-light)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <i className="fas fa-check" style={{ color: 'var(--primary)', fontSize: '0.6rem' }}></i>
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', paddingTop: '18px', borderTop: '1px solid var(--border)' }}>
                  <div>
                    <div style={{ fontFamily: '\'Poppins\',sans-serif', fontWeight: 800, color: 'var(--primary)', fontSize: '1.1rem' }}>{price}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--gray)', marginTop: '3px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <i className={emergency ? 'fas fa-phone' : 'fas fa-clock'}></i> {duration}
                    </div>
                  </div>
                  {emergency
                    ? <a href="tel:+251911234567" className="btn btn-primary btn-sm"><i className="fas fa-phone"></i> Call Now</a>
                    : <Link href="/appointment" className="btn btn-primary btn-sm"><i className="fas fa-calendar-check"></i> Book Now</Link>
                  }
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <span className="section-tag" style={{ background: 'rgba(125,211,252,0.12)', borderColor: 'rgba(125,211,252,0.25)', color: '#7DD3FC', marginBottom: '24px', display: 'inline-flex' }}>
            <i className="fas fa-star"></i> Free Consultation
          </span>
          <h2>Not Sure Which Service You Need?</h2>
          <p>Book a free consultation and our dental experts will assess your needs and recommend the best treatment plan for you.</p>
          <div className="cta-actions">
            <Link href="/appointment" className="btn btn-white btn-lg"><i className="fas fa-calendar-check"></i> Book Free Consultation</Link>
            <Link href="/contact" className="btn btn-outline-white btn-lg"><i className="fas fa-envelope"></i> Send a Message</Link>
          </div>
        </div>
      </section>
    </>
  );
}
