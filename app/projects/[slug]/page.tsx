import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProjectDetailView } from '@/components/Projects/ProjectDetailView';
import { SITE_CONFIG } from '@/config/site.config';
import { getProjectBySlug, OUR_PROJECTS } from '@/json/academyData';
import { SiteFooter } from '@/layout/Footer/SiteFooter';
import { SiteHeader } from '@/layout/Header/SiteHeader';

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return OUR_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {
      title: `Project Not Found – ${SITE_CONFIG.name}`,
    };
  }
  return {
    title: `${project.title} – ${SITE_CONFIG.name}`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="landing-shell">
      <SiteHeader variant="subpage" />
      <ProjectDetailView project={project} />
      <SiteFooter />
    </div>
  );
}
