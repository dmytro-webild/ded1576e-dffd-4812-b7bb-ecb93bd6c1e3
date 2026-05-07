import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Poppins } from "next/font/google";



export const metadata: Metadata = {
  title: 'Mesa Door Systems | Expert Garage Door Repair Grand Junction CO',
  description: 'Locally owned garage door experts in Grand Junction & Mesa County. Fast, honest garage door repair, spring replacement, and installation. Call for a free estimate!',
  keywords: ["garage door repair Grand Junction, Clifton garage door repair, commercial garage door service, broken spring replacement Grand Junction, Mesa Door Systems"],
  openGraph: {
    "title": "Mesa Door Systems | Garage Door Experts",
    "description": "Serving Grand Junction, Clifton, and Mesa County with honest, professional garage door service.",
    "siteName": "Mesa Door Systems",
    "type": "website"
  },
};

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${poppins.variable} antialiased`}>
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
