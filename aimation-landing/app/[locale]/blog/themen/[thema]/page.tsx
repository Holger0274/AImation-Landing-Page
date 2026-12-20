import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import GermanOnlyNotice from '@/components/GermanOnlyNotice';
import BlogOverview, { blogOverviewMetadata } from '@/components/blog/BlogOverview';
import { topics, topicPath } from '@/lib/data/blog-topics';

export const dynamic = 'force-static';
export const dynamicParams = false;
export function generateStaticParams() {
  return topics.map(t => ({ thema: t.id }));
}

type Props = { params: Promise<{ locale: string; thema: string }> };
const getTopic = (id: string) => topics.find(t => t.id === id) ?? notFound();
export async function generateMetadata({ params }: Props) {
  return blogOverviewMetadata(getTopic((await params).thema));
}

export default async function TopicPage({ params }: Props) {
  const { locale, thema } = await params;
  const topic = getTopic(thema);
  setRequestLocale(locale);
  if (locale === 'en') return <GermanOnlyNotice namespace="enBlogNotice" href={topicPath(topic)} />;
  return <BlogOverview topic={topic} />;
}
