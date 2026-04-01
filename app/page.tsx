import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Listings from '@/components/Listings';
import About from '@/components/About';
import Stats from '@/components/Stats';
import Communities from '@/components/Communities';
import OffersServices from '@/components/OffersServices';
import Guides from '@/components/Guides';
import PressMedia from '@/components/PressMedia';
import FeaturedVideos from '@/components/FeaturedVideos';
import AppSpotlight from '@/components/AppSpotlight';
import MagazineSpotlight from '@/components/MagazineSpotlight';
import CustomServices from '@/components/CustomServices';
import Testimonials from '@/components/Testimonials';
import Blog from '@/components/Blog';
import Philanthropy from '@/components/Philanthropy';
import SocialMedia from '@/components/SocialMedia';
import ContactForm from '@/components/ContactForm';
import OfficeLocations from '@/components/OfficeLocations';
import NewsletterCTA from '@/components/NewsletterCTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative">
      {/* 1 */}  <Navbar />
      {/* 2 */}  <Hero />
      {/* 3 */}  <Listings />
      {/* 4 */}  <About />
      {/* 5 */}  <Stats />
      {/* 6 */}  <Communities />
      {/* 7 */}  <OffersServices />
      {/* 8 */}  <Guides />
      {/* 9 */}  <PressMedia />
      {/* 10 */} <FeaturedVideos />
      {/* 11 */} <AppSpotlight />
      {/* 12 */} <MagazineSpotlight />
      {/* 13 */} <CustomServices />
      {/* 14 */} <Testimonials />
      {/* 15 */} <Blog />
      {/* 16 */} <Philanthropy />
      {/* 17 */} <SocialMedia />
      {/* 18 */} <ContactForm />
      {/* 19 */} <OfficeLocations />
      {/* 20 */} <NewsletterCTA />
      {/* 21 */} <Footer />
    </main>
  );
}
