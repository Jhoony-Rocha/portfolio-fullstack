import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { I18nWrapper } from "@/components/I18nWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Jhonatas Rocha | Full-Stack Developer",
    template: "%s | Jhonatas Rocha"
  },
  description: "Full-Stack Developer specialized in Angular, Node.js, NestJS and Java Spring Boot. Building scalable web applications and microservices architecture.",
  keywords: ["Full-Stack Developer", "Angular", "Node.js", "NestJS", "Java Spring Boot", "TypeScript", "React", "Next.js", "PostgreSQL", "Microservices"],
  authors: [{ name: "Jhonatas Rocha" }],
  creator: "Jhonatas Rocha",
  publisher: "Jhonatas Rocha",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://jhonatasrocha.dev'),
  alternates: {
    canonical: '/',
    languages: {
      'pt-BR': '/pt',
      'en-US': '/en',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    alternateLocale: ['en_US'],
    url: 'https://jhonatasrocha.dev',
    title: 'Jhonatas Rocha | Full-Stack Developer',
    description: 'Full-Stack Developer specialized in Angular, Node.js, NestJS and Java Spring Boot. Building scalable web applications and microservices architecture.',
    siteName: 'Jhonatas Rocha Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Jhonatas Rocha - Full-Stack Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jhonatas Rocha | Full-Stack Developer',
    description: 'Full-Stack Developer specialized in Angular, Node.js, NestJS and Java Spring Boot',
    images: ['/og-image.png'],
    creator: '@jhonatasrocha',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png' },
    ],
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          <I18nWrapper>{children}</I18nWrapper>
        </Providers>
      </body>
    </html>
  );
}
