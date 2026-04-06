'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '' });
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setAlert({ type: data.success ? 'success' : 'danger', msg: data.message });
      if (data.success) setForm({ name: '', phone: '', email: '', subject: '', message: '' });
    } catch {
      setAlert({ type: 'danger', msg: 'Connection error. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const infoCards = [
    { icon: 'fas fa-map-marker-alt', title: 'Our Location', content: <>Menarol Building, Bole Road<br />Addis Ababa, Ethiopia</> },
    {
      icon: 'fas fa-phone-alt', title: 'Phone Numbers',
      content: <><a href="tel:+251911234567">+251 911 234 567</a><br /><a href="tel:+251116394850">+251 116 394 850</a></>
    },
    {
      icon: 'fas fa-envelope', title: 'Email Address',
      content: <><a href="mailto:info@emebetdental.com">info@emebetdental.com</a><br /><a href="mailto:appointments@emebetdental.com">appointments@emebetdental.com</a></>
    },
    {
      icon: 'fas fa-clock', title: 'Opening Hours',
      content: (
        <div className="hours-list">
          <div className="hours-row"><span className="day">Monday – Friday</span><span className="time">7:30 AM – 6:30 PM</span></div>
          <div className="hours-row"><span className="day">Saturday</span><span className="time">8:00 AM – 4:00 PM</span></div>
          <div className="hours-row"><span className="day">Sunday</span><span className="time" style={{ color: 'var(--danger)' }}>Closed</span></div>
          <div className="hours-row" style={{ marginTop: '6px', paddingTop: '6px', borderTop: '1px solid var(--border)' }}>
            <span className="day" style={{ color: 'var(--primary)', fontWeight: 600 }}>Emergency</span>
            <span className="time" style={{ color: 'var(--primary)' }}>Call anytime</span>
          </div>
        </div>
      )
    },
  ];

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>We&apos;re here to answer your questions and schedule your visit</p>
          <nav className="breadcrumb">
            <Link href="/">Home</Link>
            <span><i className="fas fa-chevron-right"></i></span>
            <span className="current">Contact</span>
          </nav>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="contact-grid">
            {/* Info */}
            <div>
              <div className="mb-3">
                <span className="section-tag fade-in"><i className="fas fa-envelope"></i> Get in Touch</span>
                <h2 className="section-title fade-in" style={{ marginTop: '10px' }}>We&apos;d Love to Hear From You</h2>
                <div className="divider divider-left fade-in"></div>
                <p className="fade-in" style={{ marginTop: '14px' }}>Have questions about our services or want to schedule an appointment? Reach out through any of the channels below and our friendly team will get back to you promptly.</p>
              </div>
              <div className="contact-info-cards">
                {infoCards.map(({ icon, title, content }) => (
                  <div className="contact-info-card fade-in" key={title}>
                    <div className="contact-icon"><i className={icon}></i></div>
                    <div>
                      <h4>{title}</h4>
                      <p>{content}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="fade-in" style={{ marginTop: '28px' }}>
                <h4 style={{ marginBottom: '14px', fontSize: '1rem' }}>Follow Us</h4>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  {[
                    { icon: 'fab fa-facebook-f', label: 'Facebook' },
                    { icon: 'fab fa-instagram', label: 'Instagram' },
                    { icon: 'fab fa-tiktok', label: 'TikTok' },
                  ].map(({ icon, label }) => (
                    <a key={label} href="#" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 18px', background: 'var(--accent-light)', borderRadius: '50px', color: 'var(--primary)', fontSize: '0.875rem', fontWeight: 600, transition: 'var(--transition)' }}>
                      <i className={icon}></i> {label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="form-card fade-in">
              <h3><i className="fas fa-paper-plane" style={{ color: 'var(--primary)', marginRight: '10px' }}></i>Send Us a Message</h3>
              {alert && (
                <div className={`alert alert-${alert.type} show`}>
                  <i className={`fas fa-${alert.type === 'success' ? 'check-circle' : 'exclamation-circle'}`}></i> {alert.msg}
                </div>
              )}
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label>Your Name <span className="required">*</span></label>
                    <input type="text" name="name" className="form-control" placeholder="e.g. Abeba Tadesse" value={form.name} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input type="tel" name="phone" className="form-control" placeholder="+251 9XX XXX XXX" value={form.phone} onChange={handleChange} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email Address <span className="required">*</span></label>
                  <input type="email" name="email" className="form-control" placeholder="your@email.com" value={form.email} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <select name="subject" className="form-control" value={form.subject} onChange={handleChange}>
                    <option value="">Select a topic...</option>
                    <option>General Inquiry</option>
                    <option>Appointment Request</option>
                    <option>Service Information</option>
                    <option>Pricing &amp; Insurance</option>
                    <option>Emergency</option>
                    <option>Feedback / Complaint</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Message <span className="required">*</span></label>
                  <textarea name="message" className="form-control" placeholder="Tell us how we can help you..." value={form.message} onChange={handleChange} required></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
                  {loading ? <span className="spinner show"></span> : <i className="fas fa-paper-plane"></i>}
                  {loading ? ' Sending...' : ' Send Message'}
                </button>
              </form>
            </div>
          </div>

          {/* Map */}
          <div className="map-wrapper fade-in">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5!2d38.7990!3d9.0230!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85cef5ab402d%3A0x8467b6b037a24d49!2sBole%2C%20Addis%20Ababa!5e0!3m2!1sen!2set!4v1700000000000!5m2!1sen!2set"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Emebet Dental Clinic Location"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="section-padding" style={{ background: 'var(--light-bg)', padding: '60px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '28px' }}>
            {[
              { icon: 'fas fa-phone-alt', title: 'Call Us Directly', desc: 'Speak directly with our team for quick answers and emergency assistance.', btn: <a href="tel:+251911234567" className="btn btn-primary btn-sm"><i className="fas fa-phone"></i> +251 911 234 567</a> },
              { icon: 'fas fa-calendar-check', title: 'Book Online', desc: 'Use our online form to schedule your appointment at a time that works for you.', btn: <Link href="/appointment" className="btn btn-primary btn-sm"><i className="fas fa-calendar-check"></i> Book Appointment</Link> },
              { icon: 'fab fa-whatsapp', title: 'WhatsApp Us', desc: 'Send us a WhatsApp message for quick inquiries, photos, or appointment requests.', btn: <a href="https://wa.me/251911234567" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm"><i className="fab fa-whatsapp"></i> Chat on WhatsApp</a> },
            ].map(({ icon, title, desc, btn }) => (
              <div key={title} className="fade-in" style={{ textAlign: 'center', padding: '36px 24px', background: 'var(--white)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)' }}>
                <div style={{ width: '70px', height: '70px', background: 'var(--accent-light)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px', fontSize: '1.6rem', color: 'var(--primary)' }}>
                  <i className={icon}></i>
                </div>
                <h4 style={{ marginBottom: '8px' }}>{title}</h4>
                <p style={{ fontSize: '0.875rem', marginBottom: '16px' }}>{desc}</p>
                {btn}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
