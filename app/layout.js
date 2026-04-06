import '../css/style.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BackToTop from '../components/BackToTop';
import ClientEffects from '../components/ClientEffects';

export const metadata = {
  title: { default: 'Emebet Dental Clinic – Your Smile, Our Priority', template: '%s – Emebet Dental Clinic' },
  description: 'Professional dental care in Addis Ababa since 1991 E.C. Book appointments for teeth cleaning, implants, orthodontics and more.',
  keywords: 'dental clinic Addis Ababa, dentist Ethiopia, teeth cleaning, dental implants, orthodontics, Emebet dental',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <BackToTop />
        <ClientEffects />
      </body>
    </html>
  );
}
