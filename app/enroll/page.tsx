import { EnrollForm } from '@/components/Enroll/EnrollForm';
import { SiteFooter } from '@/layout/Footer/SiteFooter';
import { SiteHeader } from '@/layout/Header/SiteHeader';

interface EnrollPageProps {
  searchParams: Promise<{
    course?: string;
    fee?: string;
    duration?: string;
  }>;
}

export default async function EnrollPage({ searchParams }: EnrollPageProps) {
  const params = await searchParams;
  const parsedFee = params.fee ? Number(params.fee) : undefined;

  return (
    <div className="enroll-page">
      <SiteHeader variant="subpage" />
      <EnrollForm
        initialCourseName={params.course}
        initialCourseFee={Number.isFinite(parsedFee) ? parsedFee : undefined}
        initialCourseDuration={params.duration}
      />
      <SiteFooter />
    </div>
  );
}
