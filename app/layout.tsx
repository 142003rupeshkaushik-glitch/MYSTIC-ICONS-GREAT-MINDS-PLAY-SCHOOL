import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";
import { SCHOOL, getSiteUrl } from "@/lib/constants";
import { MotionProvider } from "@/components/MotionProvider";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const title = "Mystic Icons Great Minds Play School & Day Care | Dwarka Mor, Delhi";
const description =
  "Discover Mystic Icons Great Minds Play School & Day Care at Dwarka Mor, Delhi. Explore playful learning, preschool programs, day care and summer camp. Contact us for admission enquiries.";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: title,
    template: `%s | ${SCHOOL.shortName}`,
  },
  description,
  applicationName: SCHOOL.shortName,
  keywords: [
    "Play School in Dwarka Mor",
    "Preschool in Dwarka Mor",
    "Day Care in Dwarka Mor",
    "Kindergarten near Dwarka Mor",
    "Best Play School near Dwarka Mor",
    "Preschool in Sewak Park",
    "Kids Day Care in Dwarka Mor",
    "GMPS Dwarka Mor",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: SCHOOL.name,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true, address: true },
  category: "education",
};

export const viewport: Viewport = {
  themeColor: "#FFEFD2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${fredoka.variable} ${nunito.variable}`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
