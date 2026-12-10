import './globals.css';
import type { Metadata, Viewport } from 'next';
import { RuntimeRecovery } from '@/components/RuntimeRecovery';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/hooks/use-theme';

// Canonical origin for this deployment, used to resolve the absolute
// Open Graph / Twitter / icon URLs that crawlers and link unfurlers
// require. Set NEXT_PUBLIC_SITE_URL on your own domain (e.g.
// https://qr-canvas.example.com); otherwise fall back to the
// production deployment, including NEXT_PUBLIC_BASE_PATH when the
// app is served from a subpath such as /qr-canvas.
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/$/, '');
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  `https://iamsainikhil.com${basePath}`;

const title = 'QR Canvas';
const description =
  'Free, open-source, self-hosted dynamic QR code generator with scan analytics — edit destinations after printing, no paywalls.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${title}`,
  },
  description,
  keywords: [
    'QR code generator',
    'dynamic QR codes',
    'QR code analytics',
    'scan tracking',
    'free QR code',
    'open source',
    'self-hosted',
  ],
  authors: [{ name: 'Sai Nikhil', url: 'https://iamsainikhil.com' }],
  creator: 'Sai Nikhil',
  publisher: title,
  applicationName: title,
  category: 'technology',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: title,
    title,
    description,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'QR Canvas — free, open-source dynamic QR code generator with scan analytics',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // Icon/manifest URLs are resolved against the serving origin, not
  // metadataBase, so prefix them with basePath explicitly — otherwise
  // a subpath deployment (/qr-canvas) would point at the parent
  // site's /favicon.ico, which 404s.
  icons: {
    icon: [
      { url: `${basePath}/favicon.ico` },
      { url: `${basePath}/favicon-96x96.png`, type: 'image/png', sizes: '96x96' },
    ],
    shortcut: [`${basePath}/favicon.ico`],
    apple: [{ url: `${basePath}/apple-touch-icon.png`, type: 'image/png', sizes: '180x180' }],
  },
  manifest: `${basePath}/site.webmanifest`,
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <RuntimeRecovery />
        <Toaster />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
