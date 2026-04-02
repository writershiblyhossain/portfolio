// Server Component — no 'use client' needed
export default function JsonLd({ settings }) {
  const siteUrl = process.env.NEXTAUTH_URL || 'https://shiblydesigns.com';
  const s = settings || {};

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: s.siteTitle || 'Shibly Hossain',
    jobTitle: s.tagline || 'Graphic Designer & Visual Architect',
    description: s.bio || 'Professional graphic designer specializing in brand identity, UI/UX design, and motion graphics.',
    url: siteUrl,
    email: s.email || '',
    sameAs: [
      s.instagram, s.behance, s.dribbble, s.linkedin,
    ].filter(Boolean),
    knowsAbout: ['Graphic Design', 'Brand Identity', 'UI/UX Design', 'Motion Graphics', 'Typography', 'Web Design'],
    offers: {
      '@type': 'Offer',
      description: 'Professional graphic design services including brand identity, UI/UX, and motion graphics.',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
