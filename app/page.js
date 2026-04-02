// Server Component entry point — handles SEO + renders client page
import JsonLd from '@/components/JsonLd';
import HomePageClient from './page-client';

async function getSettings() {
  try {
    const { getDb } = await import('@/lib/mongodb');
    const db = await getDb();
    const settings = await db.collection('settings').findOne({});
    return settings ? JSON.parse(JSON.stringify(settings)) : null;
  } catch {
    return null;
  }
}

export async function generateMetadata() {
  const settings = await getSettings();
  const s = settings || {};
  const siteUrl = process.env.NEXTAUTH_URL || 'https://shiblydesigns.com';

  return {
    title: `${s.siteTitle || 'Shibly Hossain'} | ${s.tagline || 'Graphic Designer'}`,
    description: s.bio || 'Professional graphic designer specializing in brand identity, UI/UX design, and motion graphics.',
    openGraph: {
      title: `${s.siteTitle || 'Shibly Hossain'} | ${s.tagline || 'Graphic Designer'}`,
      description: s.heroSubtext || 'An editorial-first approach to brand identity and high-end digital experiences.',
      url: siteUrl,
    },
  };
}

export default async function HomePage() {
  const settings = await getSettings();
  return (
    <>
      <JsonLd settings={settings} />
      <HomePageClient />
    </>
  );
}
