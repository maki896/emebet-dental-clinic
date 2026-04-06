import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="nav-logo">
              <div className="nav-logo-icon"><i className="fas fa-tooth"></i></div>
              <div className="nav-logo-text">
                <div className="clinic-name">Emebet Dental Clinic</div>
                <div className="clinic-tagline">Your Smile, Our Priority</div>
              </div>
            </Link>
            <p>Providing quality dental care to families in Addis Ababa since 1991 E.C. Your health, comfort, and beautiful smile are our top priorities.</p>
            <div className="footer-socials">
              <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
              <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
              <a href="#" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
              <a href="#" aria-label="TikTok"><i className="fab fa-tiktok"></i></a>
            </div>
          </div>

          <div className="footer-col">
            <h5>Quick Links</h5>
            <div className="footer-links">
              <Link href="/"><i className="fas fa-chevron-right"></i> Home</Link>
              <Link href="/services"><i className="fas fa-chevron-right"></i> Services</Link>
              <Link href="/about"><i className="fas fa-chevron-right"></i> About Us</Link>
              <Link href="/gallery"><i className="fas fa-chevron-right"></i> Gallery</Link>
              <Link href="/testimonials"><i className="fas fa-chevron-right"></i> Reviews</Link>
              <Link href="/contact"><i className="fas fa-chevron-right"></i> Contact</Link>
              <Link href="/appointment"><i className="fas fa-chevron-right"></i> Book Appointment</Link>
            </div>
          </div>

          <div className="footer-col">
            <h5>Our Services</h5>
            <div className="footer-links">
              <Link href="/services"><i className="fas fa-chevron-right"></i> Teeth Cleaning</Link>
              <Link href="/services"><i className="fas fa-chevron-right"></i> Dental Implants</Link>
              <Link href="/services"><i className="fas fa-chevron-right"></i> Orthodontics</Link>
              <Link href="/services"><i className="fas fa-chevron-right"></i> Root Canal</Link>
              <Link href="/services"><i className="fas fa-chevron-right"></i> Cosmetic Dentistry</Link>
              <Link href="/services"><i className="fas fa-chevron-right"></i> Pediatric Dental</Link>
              <Link href="/services"><i className="fas fa-chevron-right"></i> Emergency Care</Link>
            </div>
          </div>

          <div className="footer-col">
            <h5>Contact Info</h5>
            <div className="footer-contact-item">
              <i className="fas fa-map-marker-alt"></i>
              <span>Menarol Building, Bole Road, Addis Ababa, Ethiopia</span>
            </div>
            <div className="footer-contact-item">
              <i className="fas fa-phone"></i>
              <span><a href="tel:+251911234567">+251 911 234 567</a></span>
            </div>
            <div className="footer-contact-item">
              <i className="fas fa-phone"></i>
              <span><a href="tel:+251116394850">+251 116 394 850</a></span>
            </div>
            <div className="footer-contact-item">
              <i className="fas fa-envelope"></i>
              <span><a href="mailto:info@emebetdental.com">info@emebetdental.com</a></span>
            </div>
            <div className="footer-contact-item">
              <i className="fas fa-clock"></i>
              <span>Mon–Sat: 7:30 AM – 6:30 PM</span>
            </div>
          </div>
        </div>

        <hr className="footer-divider" />
        <div className="footer-bottom">
          <p>&copy; 2024 Emebet Dental Clinic. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
