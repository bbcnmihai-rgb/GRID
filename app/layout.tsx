import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GRID — Cameras, drones, and the parts that keep them flying.',
  description: 'A flagship lineup of cameras and drones, every part you need to keep them running.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
