import type { Metadata } from "next";
import { DM_Sans, Noto_Sans_Gujarati, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { readStore } from "@/lib/store";
import { LocaleProvider } from "@/components/LocaleProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ScrollToTop } from "@/components/ScrollToTop";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { PagePreloader } from "@/components/PagePreloader";
import { AdmissionFloatTab } from "@/components/AdmissionFloatTab";
import { CallFloatButton } from "@/components/CallFloatButton";
import { ScrollRevealInit } from "@/components/ScrollRevealInit";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { LiveNotificationToast } from "@/components/LiveNotificationToast";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
});

const notoGujarati = Noto_Sans_Gujarati({
  subsets: ["gujarati"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-gujarati",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-devanagari",
});

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = readStore();
  return {
    title: `${settings.schoolName} | Official School Website`,
    description: settings.tagline,
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { settings, slides } = readStore();
  const activeSlides = slides.filter((s) => s.isActive);
  const firstSlideDesktop = activeSlides[0]?.desktopImageUrl || "/images/school-buses.jpg";
  const firstSlideMobile = activeSlides[0]?.mobileImageUrl || firstSlideDesktop;

  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${notoGujarati.variable} ${notoDevanagari.variable}`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/ashish-vidhyalay-lockup.png"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href={firstSlideDesktop}
          media="(min-width: 768px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href={firstSlideMobile}
          media="(max-width: 767px)"
          fetchPriority="high"
        />
      </head>
      <body className="flex min-h-screen flex-col overflow-x-clip font-sans antialiased">
        <LocaleProvider>
          <PagePreloader schoolName={settings.schoolName} />
          <ScrollProgressBar />
          <ScrollRevealInit />
          <SiteHeader settings={settings} />
          <main className="flex-1">{children}</main>
          <SiteFooter settings={settings} />
          <CallFloatButton
            phone={settings.phone}
            schoolName={settings.schoolName}
          />
          <WhatsAppButton
            number={settings.whatsappNumber}
            schoolName={settings.schoolName}
          />
          <AdmissionFloatTab
            academicYear={settings.academicYear}
            isOpen={settings.admissionsOpen}
          />
          <LiveNotificationToast />
          <ScrollToTop />
        </LocaleProvider>
      </body>
    </html>
  );
}
