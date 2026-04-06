'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const services = [
  { group: 'Preventive Care', options: ['Teeth Cleaning & Polishing', 'Dental Checkup & X-ray', 'Fluoride Treatment'] },
  { group: 'Restorative', options: ['Dental Implants', 'Root Canal Treatment', 'Dental Crowns & Bridges', 'Tooth Filling', 'Tooth Extraction'] },
  { group: 'Orthodontics', options: ['Braces (Metal / Ceramic)', 'Clear Aligners', 'Retainers'] },
  { group: 'Cosmetic', options: ['Teeth Whitening', 'Dental Veneers', 'Smile Makeover', 'Dental Bonding'] },
  { group: 'Pediatric', options: ['Child Dental Checkup', 'Pediatric Cleaning', 'Dental Sealants'] },
  { group: 'Emergency', options: ['Emergency – Severe Pain', 'Emergency – Broken Tooth', 'Emergency – Other'] },
];

const timeSlots = {
  Morning:  ['7:30 AM – 8:00 AM','8:00 AM – 8:30 AM','8:30 AM – 9:00 AM','9:00 AM – 9:30 AM','9:30 AM – 10:00 AM','10:00 AM – 10:30 AM','10:30 AM – 11:00 AM','11:00 AM – 11:30 AM','11:30 AM – 12:00 PM'],
  Afternoon:['12:00 PM – 12:30 PM','12:30 PM – 1:00 PM','1:00 PM – 1:30 PM','1:30 PM – 2:00 PM','2:00 PM – 2:30 PM','2:30 PM – 3:00 PM','3:00 PM – 3:30 PM','3:30 PM – 4:00 PM'],
  'Late Afternoon':['4:00 PM – 4:30 PM','4:30 PM – 5:00 PM','5:00 PM – 5:30 PM','5:30 PM – 6:00 PM','6:00 PM – 6:30 PM'],
};

const faqItems = [
  { q: 'Do I need to pay anything to book an appointment?', a: 'No, booking an appointment is completely free. You pay only for the dental services provided during your visit. We believe in transparent pricing with no hidden fees.' },
  { q: 'How soon will my appointment be confirmed?', a: 'We aim to confirm all appointments within a few hours during working hours. For emergency appointments, call us directly at +251 911 234 567 for immediate scheduling.' },
  { q: 'What should I bring to my first appointment?', a: 'For your first visit, please bring a valid ID, any previous dental X-rays or records if available, and a list of any medications you\'re currently taking. Arrive 10 minutes early to complete registration.' },
  { q: 'Can I reschedule or cancel my appointment?', a: 'Yes, you can reschedule or cancel by calling us at least 24 hours before your appointment. Simply call +251 911 234 567 or send a WhatsApp message.' },
  { q: 'Do you treat children? What age is appropriate?', a: 'We welcome patients of all ages! Our pediatric dentist Dr. Hana Bekele specializes in treating children from age 2 onwards. We recommend a child\'s first dental visit by their first birthday or when their first tooth appears.' },
  { q: 'Are your procedures painful?', a: 'Patient comfort is our top priority. We use modern anesthesia techniques to ensure most procedures are completely pain-free. Our team is specially trained to manage dental anxiety and will explain every step before proceeding.' },
];

export default function AppointmentPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', date: '', time: '', doctor: '', message: '', newPatient: false });
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [minDate, setMinDate] = useState('');

  useEffect(() => {
    setMinDate(new Date().toISOString().split('T')[0]);
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert(null);
    try {
      const res = await fetch('/api/appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setAlert({ type: data.success ? 'success' : 'danger', msg: data.message });
      if (data.success) setForm({ name: '', phone: '', email: '', service: '', date: '', time: '', doctor: '', message: '', newPatient: false });
    } catch {
      setAlert({ type: 'danger', msg: 'Connection error. Please try again or call us directly.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <h1>Book an Appointment</h1>
          <p>Schedule your visit in minutes — we&apos;ll confirm your slot shortly</p>
          <nav className="breadcrumb">
            <Link href="/">Home</Link>
            <span><i className="fas fa-chevron-right"></i></span>
            <span className="current">Book Appointment</span>
          </nav>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="appt-grid">
            {/* Booking Form */}
            <div className="form-card fade-in">
              <h3><i className="fas fa-calendar-check" style={{ color: 'var(--primary)', marginRight: '10px' }}></i>Schedule Your Visit</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--gray)', marginBottom: '24px' }}>Fill in the form below and we&apos;ll confirm your appointment via phone or email within a few hours.</p>

              {alert && (
                <div className={`alert alert-${alert.type} show`}>
                  <i className={`fas fa-${alert.type === 'success' ? 'check-circle' : 'exclamation-circle'}`}></i> {alert.msg}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name <span className="required">*</span></label>
                    <input type="text" name="name" className="form-control" placeholder="Your full name" value={form.name} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>Phone Number <span className="required">*</span></label>
                    <input type="tel" name="phone" className="form-control" placeholder="+251 9XX XXX XXX" value={form.phone} onChange={handleChange} required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" name="email" className="form-control" placeholder="your@email.com (for confirmation)" value={form.email} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Service Required <span className="required">*</span></label>
                  <select name="service" className="form-control" value={form.service} onChange={handleChange} required>
                    <option value="">Select a service...</option>
                    {services.map(({ group, options }) => (
                      <optgroup key={group} label={group}>
                        {options.map((o) => <option key={o}>{o}</option>)}
                      </optgroup>
                    ))}
                    <option>Other / Not Sure</option>
                  </select>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Preferred Date <span className="required">*</span></label>
                    <input type="date" name="date" className="form-control" min={minDate} value={form.date} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>Preferred Time <span className="required">*</span></label>
                    <select name="time" className="form-control" value={form.time} onChange={handleChange} required>
                      <option value="">Select a time slot...</option>
                      {Object.entries(timeSlots).map(([group, slots]) => (
                        <optgroup key={group} label={group}>
                          {slots.map((s) => <option key={s}>{s}</option>)}
                        </optgroup>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Doctor Preference</label>
                  <select name="doctor" className="form-control" value={form.doctor} onChange={handleChange}>
                    <option value="">No preference (any available doctor)</option>
                    <option>Dr. Emebet Tadesse – General Dentist</option>
                    <option>Dr. Yonas Haile – Orthodontist</option>
                    <option>Dr. Sara Bekele – Cosmetic Dentist</option>
                    <option>Dr. Dawit Girma – Oral Surgeon</option>
                    <option>Dr. Hana Bekele – Pediatric Dentist</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Additional Notes</label>
                  <textarea name="message" className="form-control" placeholder="Any symptoms, concerns, or special requests..." value={form.message} onChange={handleChange}></textarea>
                </div>
                <div className="form-group">
                  <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', cursor: 'pointer', fontWeight: 'normal' }}>
                    <input type="checkbox" name="newPatient" checked={form.newPatient} onChange={handleChange} style={{ marginTop: '3px', width: 'auto', accentColor: 'var(--primary)' }} />
                    <span style={{ fontSize: '0.875rem', color: 'var(--text)' }}>I am a new patient at Emebet Dental Clinic</span>
                  </label>
                </div>
                <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
                  {loading ? <span className="spinner show"></span> : <i className="fas fa-calendar-check"></i>}
                  {loading ? ' Booking...' : ' Confirm Appointment'}
                </button>
                <p style={{ textAlign: 'center', fontSize: '0.78rem', color: 'var(--gray)', marginTop: '14px' }}>
                  <i className="fas fa-shield-alt" style={{ color: 'var(--primary)' }}></i> Your information is kept strictly confidential and will never be shared.
                </p>
              </form>
            </div>

            {/* Sidebar */}
            <div>
              {/* How it works */}
              <div className="form-card fade-in" style={{ marginBottom: '28px' }}>
                <h4 style={{ marginBottom: '20px' }}><i className="fas fa-list-ol" style={{ color: 'var(--primary)', marginRight: '8px' }}></i>How It Works</h4>
                <div className="process-steps">
                  {[
                    { n: 1, title: 'Fill the Form', desc: 'Complete the booking form with your details, preferred service, date, and time.' },
                    { n: 2, title: 'We Confirm', desc: 'Our team reviews your request and contacts you within a few hours to confirm your slot.' },
                    { n: 3, title: 'Visit the Clinic', desc: 'Arrive 10 minutes early. We\'ll welcome you with a comfortable, professional experience.' },
                    { n: 4, title: 'Leave Smiling', desc: 'Walk out with better dental health and the confidence of a beautiful smile.' },
                  ].map(({ n, title, desc }) => (
                    <div className="process-step" key={n}>
                      <div className="step-num">{n}</div>
                      <div><h4>{title}</h4><p>{desc}</p></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Call */}
              <div className="form-card fade-in" style={{ marginBottom: '28px' }}>
                <h4 style={{ marginBottom: '16px' }}><i className="fas fa-phone-alt" style={{ color: 'var(--primary)', marginRight: '8px' }}></i>Prefer to Call?</h4>
                <p style={{ fontSize: '0.875rem', marginBottom: '16px' }}>Speak directly with our reception team for immediate scheduling.</p>
                <a href="tel:+251911234567" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginBottom: '10px' }}><i className="fas fa-phone"></i> +251 911 234 567</a>
                <a href="tel:+251116394850" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}><i className="fas fa-phone"></i> +251 116 394 850</a>
                <a href="https://wa.me/251911234567" target="_blank" rel="noopener noreferrer" className="btn" style={{ width: '100%', justifyContent: 'center', marginTop: '10px', background: '#25D366', color: 'white', borderRadius: '50px', padding: '14px 24px', fontWeight: 600 }}>
                  <i className="fab fa-whatsapp"></i> WhatsApp Us
                </a>
              </div>

              {/* Hours */}
              <div className="form-card fade-in">
                <h4 style={{ marginBottom: '16px' }}><i className="fas fa-clock" style={{ color: 'var(--primary)', marginRight: '8px' }}></i>Working Hours</h4>
                <div className="hours-list">
                  {[['Monday','7:30 AM – 6:30 PM'],['Tuesday','7:30 AM – 6:30 PM'],['Wednesday','7:30 AM – 6:30 PM'],['Thursday','7:30 AM – 6:30 PM'],['Friday','7:30 AM – 6:30 PM'],['Saturday','8:00 AM – 4:00 PM'],['Sunday','Closed']].map(([day, time]) => (
                    <div key={day} className="hours-row" style={{ padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                      <span className="day">{day}</span>
                      <span className="time" style={time === 'Closed' ? { color: 'var(--danger)' } : {}}>{time}</span>
                    </div>
                  ))}
                </div>
                <div style={{ background: 'var(--accent-light)', borderRadius: 'var(--radius-sm)', padding: '12px', marginTop: '16px', display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <i className="fas fa-info-circle" style={{ color: 'var(--primary)', marginTop: '2px' }}></i>
                  <span style={{ fontSize: '0.82rem', color: 'var(--primary)' }}>For dental emergencies, call us at any time and we will prioritize your case.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding" style={{ background: 'var(--light-gray)' }}>
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag fade-in"><i className="fas fa-question-circle"></i> FAQ</span>
            <h2 className="section-title fade-in">Frequently Asked Questions</h2>
            <div className="divider fade-in"><span className="divider-inner"></span></div>
          </div>
          <div className="faq-list">
            {faqItems.map(({ q, a }, i) => (
              <div key={i} className={`faq-item fade-in${openFaq === i ? ' open' : ''}`}>
                <button className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  {q} <i className="fas fa-chevron-down"></i>
                </button>
                <div className="faq-answer">
                  <div className="faq-answer-inner">{a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
