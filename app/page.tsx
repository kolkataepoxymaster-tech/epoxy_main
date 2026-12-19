import { BenefitsSection } from '@/components/HomeOther/BenefitsSection';
import { ContactSection } from '@/components/HomeOther/ContactSection';
import { FaqSection } from '@/components/HomeOther/FaqSection';
import { FeaturedCourseSection } from '@/components/HomeOther/FeaturedCourseSection';
import { HeroSection } from '@/components/HomeOther/HeroSection';
import { MediaGridSection } from '@/components/HomeOther/MediaGridSection';
import { ProjectsSection } from '@/components/HomeOther/ProjectsSection';
// import { ServiceRequestModal } from '@/components/HomeOther/ServiceRequestModal';
import { ShopBannerSection } from '@/components/HomeOther/ShopBannerSection';
import { SpecialitiesSection } from '@/components/HomeOther/SpecialitiesSection';
import { StatsSection } from '@/components/HomeOther/StatsSection';
import { TraditionSection } from '@/components/HomeOther/TraditionSection';
import { WhyCourseSection } from '@/components/HomeOther/WhyCourseSection';
import {
  MASTER_TRAINER_VIDEOS,
  STUDENT_SUCCESS_VIDEOS,
  WORKSHOP_GALLERY_IMAGES,
} from '@/json/academyData';
import { SiteFooter } from '@/layout/Footer/SiteFooter';
import { SiteHeader } from '@/layout/Header/SiteHeader';
import { TranslatedText } from '@/ui/TranslatedText';

export default function HomePage() {
  return (
    <div className="landing-shell">
      <SiteHeader variant="landing" />

      <main>
        <HeroSection />
        <StatsSection />

        <section id="courses">
          <div className="wrap">
            <h3 className="sec">
              <TranslatedText i18nKey="landing.ourCourse" />
            </h3>
            <FeaturedCourseSection />
            <BenefitsSection />
            <WhyCourseSection />
            <ProjectsSection />

            <MediaGridSection
              variant="master"
              eyebrow="WORDS FROM THE EXPERT"
              eyebrowKey="landing.masterEyebrow"
              heading="Listen from our Master"
              headingKey="landing.masterHeading"
              subtitle="Real insights and guidance straight from India's leading epoxy craftsman."
              subtitleKey="landing.masterSubtitle"
              placeholderLabel="Video"
              count={MASTER_TRAINER_VIDEOS.length}
              items={MASTER_TRAINER_VIDEOS}
              type="video"
            />

            <MediaGridSection
              heading="Workshop Gallery"
              headingKey="landing.workshopHeading"
              placeholderLabel="Photo"
              count={3}
              items={WORKSHOP_GALLERY_IMAGES}
              type="image"
            />

            <TraditionSection
              heading="Tradition Gallery"
              headingKey="landing.traditionHeading"
              placeholderLabel="Photo"
              count={3}
            />

            <SpecialitiesSection />

            <MediaGridSection
              id="success-slider"
              heading="Student Success Stories"
              headingKey="landing.successHeading"
              placeholderLabel="Testimonial video"
              count={3}
              items={STUDENT_SUCCESS_VIDEOS}
              type="video"
            />

            <FaqSection />
          </div>
        </section>

        <ContactSection />
        <ShopBannerSection />
      </main>

      <SiteFooter />
      {/* <ServiceRequestModal /> */}
    </div>
  );
}
