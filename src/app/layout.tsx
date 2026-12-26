import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { GoogleAnalytics } from '@next/third-parties/google';
import { SITE_ORIGIN, siteUrl } from '@/lib/site';
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const themeScript = `
  (() => {
    try {
      const storedTheme = localStorage.getItem('portfolio-theme');
      const theme = storedTheme === 'dark' ? 'dark' : 'light';
      document.documentElement.dataset.theme = theme;
      document.documentElement.style.colorScheme = theme;
    } catch (error) {
      document.documentElement.dataset.theme = 'light';
      document.documentElement.style.colorScheme = 'light';
    }
  })();
`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: "Nayan B Anand | Software Developer",
    template: "%s | Nayan B Anand",
  },
  description:
    "Modern software developer portfolio showcasing product-driven web apps, UI/UX design, and clean frontend-to-backend solutions.",
  keywords: [
    "Nayan B Anand",
    "software developer",
    "full-stack developer",
    "portfolio",
    "Next.js",
    "React",
    "web developer",
    "frontend",
    "backend",
    "product design",
    "software engineering",
  ],
  openGraph: {
    title: "Nayan B Anand | Software Developer",
    description:
      "Modern software developer portfolio showcasing product-driven web apps, UI/UX design, and clean frontend-to-backend solutions.",
    url: siteUrl('/'),
    siteName: "Nayan B Anand Portfolio",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: siteUrl('/profile(2).png'),
        width: 848,
        height: 1264,
        alt: "Nayan B Anand | Software Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nayan B Anand | Software Developer",
    description:
      "Modern software developer portfolio showcasing product-driven web apps, UI/UX design, and clean frontend-to-backend solutions.",
    images: [siteUrl('/profile(2).png')],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} antialiased`}>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
      <GoogleAnalytics gaId="G-1FM1Z35RX7" />
    </html>
  );
}
