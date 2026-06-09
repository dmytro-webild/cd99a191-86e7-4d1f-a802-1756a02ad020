import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Libre_Baskerville } from "next/font/google";



export const metadata: Metadata = {
  title: 'SONORA RD | Where Silence Meets the Mountains',
  description: 'Experience unparalleled tranquility and breathtaking mountain views at Sonora RD, a luxury retreat nestled beneath Mt. Blanca. Your Colorado hidden sanctuary awaits.',
  keywords: ["luxury retreat, mountain sanctuary, Mt. Blanca, Colorado escape, peaceful getaway, exclusive lodging, nature retreat"],
  openGraph: {
    "title": "SONORA RD | Where Silence Meets the Mountains",
    "description": "Experience unparalleled tranquility and breathtaking mountain views at Sonora RD, a luxury retreat nestled beneath Mt. Blanca. Your Colorado hidden sanctuary awaits.",
    "url": "https://www.sonorard.com",
    "siteName": "SONORA RD",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/people-relaxing-their-wooden-home_23-2151335828.jpg",
        "alt": "Cinematic view of Mt. Blanca and luxury retreat"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "SONORA RD | Where Silence Meets the Mountains",
    "description": "Experience unparalleled tranquility and breathtaking mountain views at Sonora RD, a luxury retreat nestled beneath Mt. Blanca. Your Colorado hidden sanctuary awaits.",
    "images": [
      "http://img.b2bpic.net/free-photo/people-relaxing-their-wooden-home_23-2151335828.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${libreBaskerville.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
