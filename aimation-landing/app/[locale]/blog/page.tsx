import { setRequestLocale } from 'next-intl/server';
import GermanOnlyNotice from '@/components/GermanOnlyNotice';
import BlogOverview, { blogOverviewMetadata } from '@/components/blog/BlogOverview';

export const dynamic = 'force-static';
export const metadata = blogOverviewMetadata();

export default async function BlogOverviewPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (locale === 'en') return <GermanOnlyNotice namespace="enBlogNotice" href="/blog" />;
  return <BlogOverview />;
}
