export default function robots() {
  const baseUrl = process.env.NEXTAUTH_URL || 'https://shiblydesigns.com';
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/st/zaroon/admin/', '/api/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
