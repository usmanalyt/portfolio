import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Montserrat, Unbounded } from "next/font/google";
import { PROFILE } from "@/lib/portfolio-data";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-unbounded",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#111319" },
    { media: "(prefers-color-scheme: light)", color: "#F6F8FB" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: {
    default: `${PROFILE.fullName} — ${PROFILE.title}`,
    template: `%s | ${PROFILE.shortName}`,
  },
  description: PROFILE.about,
  keywords: [
    "Usman Usman Abubakar",
    "Full-Stack Software Engineer",
    "TypeScript",
    "React",
    "Next.js",
    "Java",
    "Python",
    "Applied AI",
    "IoT Systems",
    "Perlis Malaysia",
  ],
  authors: [{ name: PROFILE.fullName, url: PROFILE.siteUrl }],
  creator: PROFILE.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PROFILE.siteUrl,
    siteName: PROFILE.fullName,
    title: `${PROFILE.fullName} — ${PROFILE.title} | ${PROFILE.specialty}`,
    description: PROFILE.about,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.fullName} — ${PROFILE.title}`,
    description: PROFILE.about,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const THEME_INIT_SCRIPT = `
(function(){
  try {
    var mode = localStorage.getItem('usman-theme');
    if (mode === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
    document.documentElement.style.setProperty('--hue', '34');
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${unbounded.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-[var(--body-color)] text-[var(--text-color)] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--first-color)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
