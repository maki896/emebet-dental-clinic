'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const galleryItems = [
  /* ── Clinic ── */
  { src: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&auto=format&fit=crop&q=85', alt: 'Modern reception area', caption: 'Modern Reception & Welcome Desk', category: 'clinic' },
  { src: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=800&auto=format&fit=crop&q=85', alt: 'Comfortable patient lounge', caption: 'Patient Comfort Waiting Lounge', category: 'clinic' },
  { src: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&auto=format&fit=crop&q=85', alt: 'Premium treatment room', caption: 'Premium Treatment Room', category: 'clinic' },
  { src: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&auto=format&fit=crop&q=85', alt: 'Clinic entrance Menarol Building', caption: 'Our Home – Menarol Building, Bole Rd', category: 'clinic' },
  { src: 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=800&auto=format&fit=crop&q=85', alt: 'Sterile autoclave room', caption: 'Sterile Preparation & Autoclave Room', category: 'clinic' },
  { src: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?w=800&auto=format&fit=crop&q=85', alt: 'Private consultation office', caption: 'Private Consultation Office', category: 'clinic' },
  /* ── Equipment ── */
  { src: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&auto=format&fit=crop&q=85', alt: 'State-of-the-art dental chair', caption: 'State-of-the-Art Dental Chair Unit', category: 'equipment' },
  { src: 'https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=800&auto=format&fit=crop&q=85', alt: 'Precision dental instruments', caption: 'Precision Sterilized Instrument Set', category: 'equipment' },
  { src: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&auto=format&fit=crop&q=85', alt: 'Digital X-ray system', caption: 'Digital Panoramic X-Ray System', category: 'equipment' },
  { src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&auto=format&fit=crop&q=85', alt: 'Laser whitening unit', caption: 'Professional Laser Whitening System', category: 'equipment' },
  { src: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&auto=format&fit=crop&q=85', alt: 'Dental microscope', caption: 'High-Magnification Surgical Microscope', category: 'equipment' },
  { src: 'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?w=800&auto=format&fit=crop&q=85', alt: '3D dental scanner', caption: 'Intraoral 3D Scanning Technology', category: 'equipment' },
  /* ── Team ── */
  { src: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=800&auto=format&fit=crop&q=85', alt: 'Full expert dental team', caption: 'Our Full Expert Medical Team', category: 'team' },
  { src: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&auto=format&fit=crop&q=85', alt: 'Dentist treating patient', caption: 'Precise Patient Care in Action', category: 'team' },
  { src: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&auto=format&fit=crop&q=85', alt: 'Doctor patient consultation', caption: 'Personalised Treatment Consultation', category: 'team' },
  { src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&auto=format&fit=crop&q=85', alt: 'Surgical dental procedure', caption: 'Expert Surgical Procedure Underway', category: 'team' },
  { src: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=800&auto=format&fit=crop&q=85', alt: 'Dentist examining patient', caption: 'Thorough Diagnostic Examination', category: 'team' },
  /* ── Results ── */
  { src: 'https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?w=800&auto=format&fit=crop&q=85', alt: 'Veneer smile transformation', caption: 'Porcelain Veneer Smile Transformation', category: 'results' },
  { src: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&auto=format&fit=crop&q=85', alt: 'Complete smile makeover result', caption: 'Complete Smile Makeover Result', category: 'results' },
  { src: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=800&auto=format&fit=crop&q=85', alt: 'Orthodontic final result', caption: 'Orthodontic Treatment – Final Result', category: 'results' },
  { src: 'https://images.unsplash.com/photo-1625087938693-f3b06a78e4af?w=800&auto=format&fit=crop&q=85', alt: 'Teeth whitening 8-shade', caption: '8-Shade Teeth Whitening Result', category: 'results' },
  { src: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&auto=format&fit=crop&q=85', alt: 'Dental implant natural result', caption: 'Dental Implant – Natural Perfect Look', category: 'results' },
];

const dentalBA = [
  {
    before: 'https://images.unsplash.com/photo-1625087938693-f3b06a78e4af?w=600&auto=format&fit=crop&q=80',
    after:  'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&auto=format&fit=crop&q=80',
    icon: 'fas fa-sun', color: '#F59E0B',
    title: 'Professional Whitening',
    desc: '8-shade improvement in a single 90-minute laser session. Long-lasting results with custom take-home kit included.',
    stat: '8 Shades', statLabel: 'Brighter',
  },
  {
    before: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=600&auto=format&fit=crop&q=80',
    after:  'https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?w=600&auto=format&fit=crop&q=80',
    icon: 'fas fa-magic', color: '#0077B6',
    title: 'Porcelain Veneers',
    desc: 'Complete smile redesign with 8 ultra-thin veneers, achieving a Hollywood-perfect, natural result in just two visits.',
    stat: '2 Visits', statLabel: 'To Transform',
  },
  {
    before: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&auto=format&fit=crop&q=80',
    after:  'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&auto=format&fit=crop&q=80',
    icon: 'fas fa-align-center', color: '#06B6D4',
    title: 'Clear Aligner Orthodontics',
    desc: 'Perfect bite alignment after 18 months of invisible aligner therapy — discreet, comfortable, and life-changing.',
    stat: '18 Months', statLabel: 'Treatment',
  },
];

const equipmentBA = [
  {
    before: 'https://images.unsplash.com/photo-1516841273335-e39b37888115?w=600&auto=format&fit=crop&q=80',
    after:  'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&auto=format&fit=crop&q=80',
    icon: 'fas fa-chair', tag: '2010 → 2023',
    title: 'Dental Chair Upgrade',
    desc: 'Replaced manual units with fully programmable electric chairs featuring patient-monitoring, LED lighting, and memory positions.',
    badge: 'New Unit',
  },
  {
    before: 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=600&auto=format&fit=crop&q=80',
    after:  'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&auto=format&fit=crop&q=80',
    icon: 'fas fa-x-ray', tag: 'Film → Digital',
    title: 'X-Ray Technology',
    desc: 'Upgraded from traditional film X-rays to a fully digital panoramic system — 80% less radiation with instant diagnosis.',
    badge: '–80% Radiation',
  },
  {
    before: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&auto=format&fit=crop&q=80',
    after:  'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=600&auto=format&fit=crop&q=80',
    icon: 'fas fa-hospital', tag: '2015 → 2024',
    title: 'Full Clinic Renovation',
    desc: 'Complete facility redesign — modern interiors, enhanced sterilization systems, and patient-comfort focused treatment rooms.',
    badge: 'Fully Remodelled',
  },
];

const tabs = [
  { id: 'all',       label: 'All Photos', icon: 'fas fa-th-large' },
  { id: 'clinic',    label: 'Clinic',     icon: 'fas fa-hospital-alt' },
  { id: 'equipment', label: 'Equipment',  icon: 'fas fa-microscope' },
  { id: 'team',      label: 'Our Team',   icon: 'fas fa-user-md' },
  { id: 'results',   label: 'Results',    icon: 'fas fa-smile-beam' },
];

export default function GalleryPage() {
  const [activeTab, setActiveTab]   = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filtered = activeTab === 'all'
    ? galleryItems
    : galleryItems.filter((i) => i.category === activeTab);

  const openLightbox  = (idx) => setLightboxIdx(idx);
  const closeLightbox = ()    => setLightboxIdx(null);
  const prevPhoto     = (e)   => { e.stopPropagation(); setLightboxIdx((p) => (p - 1 + filtered.length) % filtered.length); };
  const nextPhoto     = (e)   => { e.stopPropagation(); setLightboxIdx((p) => (p + 1) % filtered.length); };

  const countFor = (cat) => cat === 'all' ? galleryItems.length : galleryItems.filter((i) => i.category === cat).length;

  return (
    <>
      {/* ── Page Hero ── */}
      <section className="page-hero">
        <div className="container">
          <h1>Our Gallery</h1>
          <p>Inside our world-class clinic, advanced equipment, and smile transformations</p>
          <nav className="breadcrumb">
            <Link href="/">Home</Link>
            <span><i className="fas fa-chevron-right"></i></span>
            <span className="current">Gallery</span>
          </nav>
        </div>
      </section>

      {/* ── Gallery Stats Strip ── */}
      <div style={{ background: 'var(--grad-hero)', padding: '28px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0', flexWrap: 'wrap' }}>
            {[
              { icon: 'fas fa-images',      num: '22+',  label: 'Total Photos' },
              { icon: 'fas fa-hospital-alt',num: '6',   label: 'Clinic Areas' },
              { icon: 'fas fa-microscope',  num: '6',   label: 'Equipment Units' },
              { icon: 'fas fa-smile-beam',  num: '5',   label: 'Patient Results' },
              { icon: 'fas fa-exchange-alt',num: '6',   label: 'Before & After' },
            ].map(({ icon, num, label }) => (
              <div key={label} style={{ textAlign: 'center', padding: '10px 32px', borderRight: '1px solid rgba(255,255,255,0.08)' }}
                className="gallery-stat-item">
                <i className={icon} style={{ color: '#7DD3FC', fontSize: '1.1rem', marginBottom: '6px', display: 'block' }}></i>
                <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: '1.5rem', color: '#fff', lineHeight: 1 }}>{num}</div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.55)', marginTop: '4px', letterSpacing: '0.3px' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main Gallery ── */}
      <section className="section-padding">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag fade-in"><i className="fas fa-images"></i> Visual Tour</span>
            <h2 className="section-title fade-in">See Our World-Class Facility</h2>
            <div className="divider fade-in"><span className="divider-inner"></span></div>
            <p className="section-subtitle fade-in">From spotless treatment rooms to cutting-edge equipment and stunning smile results — see what sets us apart.</p>
          </div>

          {/* Filter Tabs with icons + counts */}
          <div className="gallery-tabs fade-in" style={{ marginBottom: '44px' }}>
            {tabs.map(({ id, label, icon }) => (
              <button
                key={id}
                className={`gallery-tab${activeTab === id ? ' active' : ''}`}
                onClick={() => setActiveTab(id)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}
              >
                <i className={icon}></i>
                {label}
                <span style={{
                  background: activeTab === id ? 'rgba(255,255,255,0.25)' : 'rgba(0,119,182,0.1)',
                  color:      activeTab === id ? '#fff' : 'var(--primary)',
                  borderRadius: '50px', fontSize: '0.72rem', fontWeight: 700,
                  padding: '1px 8px', lineHeight: '18px',
                }}>
                  {countFor(id)}
                </span>
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
          <div style={{ columns: 3, columnGap: '14px' }}>
            {filtered.map(({ src, alt, caption }, idx) => (
              <div
                key={src}
                className="gallery-item fade-in"
                style={{ breakInside: 'avoid', marginBottom: '14px' }}
                onClick={() => openLightbox(idx)}
              >
                <Image
                  src={src} alt={alt}
                  width={800} height={560}
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
                <div className="gallery-overlay">
                  <div style={{ width: '52px', height: '52px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <i className="fas fa-expand-alt" style={{ color: '#fff', fontSize: '1.1rem' }}></i>
                  </div>
                </div>
                <div className="gallery-caption">{caption}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Dental Before & After ── */}
      <section className="section-padding" style={{ background: 'var(--light-gray)' }}>
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag fade-in"><i className="fas fa-smile-beam"></i> Patient Transformations</span>
            <h2 className="section-title fade-in">Before &amp; After Results</h2>
            <div className="divider fade-in"><span className="divider-inner"></span></div>
            <p className="section-subtitle fade-in">Real patients, real results. See the life-changing power of modern dental care at Emebet Dental Clinic.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '28px' }}>
            {dentalBA.map(({ before, after, icon, color, title, desc, stat, statLabel }) => (
              <div key={title} className="fade-in" style={{
                background: 'var(--white)', borderRadius: '20px', overflow: 'hidden',
                boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)',
                transition: 'var(--transition)',
              }}>
                {/* Split image */}
                <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', height: '220px' }}>
                  <div style={{ position: 'relative', overflow: 'hidden' }}>
                    <Image src={before} alt={`Before ${title}`} width={300} height={220}
                      style={{ width: '100%', height: '220px', objectFit: 'cover', display: 'block', filter: 'brightness(0.88) saturate(0.7)' }} />
                    <div style={{ position: 'absolute', bottom: '10px', left: '10px', background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)', color: '#fff', fontSize: '0.68rem', fontWeight: 800, padding: '4px 12px', borderRadius: '50px', letterSpacing: '1.5px' }}>BEFORE</div>
                  </div>
                  <div style={{ position: 'relative', overflow: 'hidden' }}>
                    <Image src={after} alt={`After ${title}`} width={300} height={220}
                      style={{ width: '100%', height: '220px', objectFit: 'cover', display: 'block' }} />
                    <div style={{ position: 'absolute', bottom: '10px', right: '10px', background: 'var(--grad-primary)', color: '#fff', fontSize: '0.68rem', fontWeight: 800, padding: '4px 12px', borderRadius: '50px', letterSpacing: '1.5px' }}>AFTER</div>
                  </div>
                  {/* Centre divider */}
                  <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '3px', background: '#fff', transform: 'translateX(-50%)', zIndex: 2 }}></div>
                  <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', zIndex: 3,
                    width: '32px', height: '32px', borderRadius: '50%', background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.25)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <i className="fas fa-exchange-alt" style={{ color: 'var(--primary)', fontSize: '0.7rem' }}></i>
                  </div>
                </div>

                {/* Card body */}
                <div style={{ padding: '22px 24px 24px' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <i className={icon} style={{ color, fontSize: '0.9rem' }}></i>
                      </div>
                      <h4 style={{ fontSize: '1rem', margin: 0, fontWeight: 700 }}>{title}</h4>
                    </div>
                    <div style={{ textAlign: 'center', background: 'var(--light-gray)', borderRadius: '10px', padding: '6px 12px', flexShrink: 0 }}>
                      <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: '0.9rem', color, lineHeight: 1 }}>{stat}</div>
                      <div style={{ fontSize: '0.65rem', color: 'var(--gray)', marginTop: '2px', whiteSpace: 'nowrap' }}>{statLabel}</div>
                    </div>
                  </div>
                  <p style={{ fontSize: '0.83rem', margin: 0, color: 'var(--gray)', lineHeight: 1.7 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Equipment Before & After ── */}
      <section className="section-padding" style={{ background: 'var(--white)' }}>
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag fade-in"><i className="fas fa-tools"></i> Technology Upgrades</span>
            <h2 className="section-title fade-in">Equipment &amp; Facility Evolution</h2>
            <div className="divider fade-in"><span className="divider-inner"></span></div>
            <p className="section-subtitle fade-in">Our commitment to excellence means continuous investment in the latest dental technology for safer, faster, more comfortable care.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '28px' }}>
            {equipmentBA.map(({ before, after, icon, tag, title, desc, badge }) => (
              <div key={title} className="fade-in" style={{
                background: 'var(--white)', borderRadius: '20px', overflow: 'hidden',
                boxShadow: 'var(--shadow)', border: '1px solid var(--border)',
                transition: 'var(--transition)',
              }}>
                {/* Stacked images */}
                <div style={{ position: 'relative' }}>
                  {/* Before */}
                  <div style={{ position: 'relative' }}>
                    <Image src={before} alt={`Before ${title}`} width={600} height={190}
                      style={{ width: '100%', height: '190px', objectFit: 'cover', display: 'block', filter: 'grayscale(0.5) brightness(0.85)' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'rgba(2,11,24,0.45)' }}></div>
                    <div style={{ position: 'absolute', top: '12px', left: '12px', fontSize: '0.7rem', fontWeight: 700, color: 'rgba(255,255,255,0.7)', letterSpacing: '1.5px', textTransform: 'uppercase' }}>Before</div>
                    <div style={{ position: 'absolute', bottom: '12px', right: '12px', background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', fontSize: '0.72rem', fontWeight: 600, padding: '4px 12px', borderRadius: '50px' }}>Old System</div>
                  </div>

                  {/* Year pill connector */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0', position: 'relative', height: '36px', background: 'var(--white)' }}>
                    <div style={{ position: 'absolute', left: 0, right: 0, height: '1px', background: 'var(--border)' }}></div>
                    <div style={{ position: 'relative', zIndex: 1, background: 'var(--grad-primary)', color: '#fff', borderRadius: '50px', fontSize: '0.72rem', fontWeight: 700, padding: '4px 16px', letterSpacing: '0.5px', boxShadow: '0 4px 14px rgba(0,119,182,0.3)' }}>
                      <i className="fas fa-arrow-down" style={{ marginRight: '5px' }}></i>{tag}
                    </div>
                  </div>

                  {/* After */}
                  <div style={{ position: 'relative' }}>
                    <Image src={after} alt={`After ${title}`} width={600} height={190}
                      style={{ width: '100%', height: '190px', objectFit: 'cover', display: 'block' }} />
                    <div style={{ position: 'absolute', top: '12px', left: '12px', fontSize: '0.7rem', fontWeight: 700, color: 'rgba(255,255,255,0.9)', letterSpacing: '1.5px', textTransform: 'uppercase' }}>After</div>
                    <div style={{ position: 'absolute', bottom: '12px', right: '12px', background: 'var(--grad-primary)', color: '#fff', fontSize: '0.72rem', fontWeight: 700, padding: '4px 12px', borderRadius: '50px', boxShadow: '0 4px 12px rgba(0,119,182,0.4)' }}>{badge}</div>
                  </div>
                </div>

                {/* Card footer */}
                <div style={{ padding: '18px 22px 20px', borderTop: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <div style={{ width: '34px', height: '34px', borderRadius: '8px', background: 'var(--accent-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <i className={icon} style={{ color: 'var(--primary)', fontSize: '0.85rem' }}></i>
                    </div>
                    <h4 style={{ fontSize: '0.95rem', margin: 0, fontWeight: 700 }}>{title}</h4>
                  </div>
                  <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--gray)', lineHeight: 1.7 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Lightbox ── */}
      {lightboxIdx !== null && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(2,11,24,0.95)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          onClick={closeLightbox}
        >
          {/* Prev */}
          <button onClick={prevPhoto} style={{ position: 'absolute', left: '24px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', width: '48px', height: '48px', borderRadius: '50%', fontSize: '1.1rem', cursor: 'pointer', backdropFilter: 'blur(8px)', transition: 'all 0.2s ease', zIndex: 1 }}>
            <i className="fas fa-chevron-left"></i>
          </button>

          <div style={{ position: 'relative', maxWidth: '90vw', maxHeight: '88vh' }} onClick={(e) => e.stopPropagation()}>
            {/* Close */}
            <button onClick={closeLightbox} style={{ position: 'absolute', top: '-44px', right: 0, background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', fontSize: '1.5rem', cursor: 'pointer', transition: 'color 0.2s' }}>
              <i className="fas fa-times"></i>
            </button>

            <Image
              src={filtered[lightboxIdx].src}
              alt={filtered[lightboxIdx].alt}
              width={1200} height={800}
              style={{ maxWidth: '88vw', maxHeight: '78vh', width: 'auto', height: 'auto', display: 'block', borderRadius: '16px', boxShadow: '0 0 80px rgba(0,0,0,0.6)' }}
            />

            {/* Caption + counter */}
            <div style={{ marginTop: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
              <div style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.88rem', fontWeight: 500 }}>
                <i className="fas fa-camera" style={{ marginRight: '7px', color: '#7DD3FC' }}></i>
                {filtered[lightboxIdx].caption}
              </div>
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.78rem', whiteSpace: 'nowrap' }}>
                {lightboxIdx + 1} / {filtered.length}
              </div>
            </div>
          </div>

          {/* Next */}
          <button onClick={nextPhoto} style={{ position: 'absolute', right: '24px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', width: '48px', height: '48px', borderRadius: '50%', fontSize: '1.1rem', cursor: 'pointer', backdropFilter: 'blur(8px)', transition: 'all 0.2s ease', zIndex: 1 }}>
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      )}

      {/* ── CTA ── */}
      <section className="cta-banner">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <span className="section-tag" style={{ background: 'rgba(125,211,252,0.12)', borderColor: 'rgba(125,211,252,0.25)', color: '#7DD3FC', marginBottom: '24px', display: 'inline-flex' }}>
            <i className="fas fa-calendar-check"></i> Start Your Journey
          </span>
          <h2>Ready to Transform Your Smile?</h2>
          <p>Join thousands of patients who have trusted us with their smiles. Book your appointment today.</p>
          <div className="cta-actions">
            <Link href="/appointment" className="btn btn-white btn-lg"><i className="fas fa-calendar-check"></i> Book Appointment</Link>
            <Link href="/testimonials" className="btn btn-outline-white btn-lg"><i className="fas fa-star"></i> Read Reviews</Link>
          </div>
        </div>
      </section>
    </>
  );
}
