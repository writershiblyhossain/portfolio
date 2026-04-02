import './globals.css';
import NextAuthProvider from '@/components/SessionProvider';

const siteUrl = process.env.NEXTAUTH_URL || 'https://shiblydesigns.com';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Shibly Hossain | Graphic Designer & Visual Architect',
    template: '%s | Shibly Hossain',
  },
  description:
    'Shibly Hossain is a professional graphic designer specializing in brand identity, UI/UX design, motion graphics, and editorial design. Based in Bangladesh, working globally.',
  keywords: [
    'Shibly Hossain', 'graphic designer', 'brand identity', 'UI UX design',
    'motion graphics', 'visual architect', 'logo design', 'Bangladesh designer',
    'portfolio', 'creative director', 'digital design',
  ],
  authors: [{ name: 'Shibly Hossain', url: siteUrl }],
  creator: 'Shibly Hossain',
  publisher: 'Shibly Hossain Studio',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Shibly Hossain Portfolio',
    title: 'Shibly Hossain | Graphic Designer & Visual Architect',
    description:
      'Professional graphic designer specializing in brand identity, UI/UX, and motion graphics. Crafting digital artifacts for the next generation of cultural leaders.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Shibly Hossain — Graphic Designer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shibly Hossain | Graphic Designer',
    description: 'Professional graphic designer — brand identity, UI/UX, motion graphics.',
    images: ['/og-image.jpg'],
    creator: '@shiblydesigns',
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@200;300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <NextAuthProvider>{children}</NextAuthProvider>
      </body>
    </html>
  );
}
