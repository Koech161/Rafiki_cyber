import type { Metadata } from "next";
import { Jost } from "next/font/google";
import "./globals.css";

const jost = Jost({
  subsets: ['latin'],
  weight: ['400', '700'], 
  variable: '--font-jost', 
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Rafiki Cyber Café - Futuristic Internet & Gaming Lounge',
  description: 'High-speed internet, premium gaming, and a vibrant community in a futuristic cyber café.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
       className={`${jost.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
