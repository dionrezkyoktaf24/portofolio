import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Dion Rezky Oktavino – Portfolio',
  description: 'Dion Rezky Oktavino is a Fullstack Developer building modern digital products with React, Next.js, and expressive interfaces.',
  metadataBase: new URL('https://example.com'),
  openGraph: {
    title: 'Dion Rezky Oktavino – Portfolio',
    description: 'Fullstack Developer portfolio showcasing projects, experience, and contact details.',
    type: 'website',
    siteName: 'Dion Rezky Oktavino',
    locale: 'en_US',
    url: 'https://example.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dion Rezky Oktavino – Portfolio',
    description: 'Fullstack Developer portfolio showcasing projects, experience, and contact details.',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-text antialiased">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="video-bg"
          poster="/images/projects/utama.jpeg"
        >
          <source src="/images/projects/vidbg.mp4" type="video/mp4" />
        </video>
        {children}
      </body>
    </html>
  );
}
