'use client';

import { useFeaturedCourseQuery } from '@/services/api/course/course.hooks';
import { CourseBenefitsAndCta } from '@/components/Course/CourseBenefitsAndCta';
import { CourseHero } from '@/components/Course/CourseHero';
import { CourseHighlights } from '@/components/Course/CourseHighlights';
import { CourseStickySidebar } from '@/components/Course/CourseStickySidebar';
import { CourseTopics } from '@/components/Course/CourseTopics';
import { FEATURED_COURSE_FALLBACK } from '@/json/academyData';
import { SiteFooter } from '@/layout/Footer/SiteFooter';
import { SiteHeader } from '@/layout/Header/SiteHeader';

export default function CoursePage() {
  const { data } = useFeaturedCourseQuery();
  const course = data || FEATURED_COURSE_FALLBACK;

  return (
    <>
      <SiteHeader variant="subpage" />

      <main className="cd">
        <CourseHero course={course} />

        <section className="cd-body">
          <div className="container">
            <div className="cd-layout">
              <div className="cd-main">
                <CourseHighlights highlights={course.highlights} />
                <CourseTopics included={course.included} excluded={course.excluded} />
              </div>

              <CourseStickySidebar course={course} />
            </div>

            <CourseBenefitsAndCta course={course} />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
