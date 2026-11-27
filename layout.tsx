import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Arun Kumar — Video Editor & Motion Designer',
  description: 'Cinematic video editing, motion design and visual storytelling by Arun Kumar.',
  metadataBase: new URL('https://example.com'),
  openGraph: { title: 'Arun Kumar — Visual Storyteller', description: 'Video Editor · Motion Designer · Visual Storyteller', type: 'website' }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
