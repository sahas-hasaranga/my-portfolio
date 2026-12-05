import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sahas-hasaranga.github.io/my-portfolio/"),
  title: "Sahas Hasaranga | Software Developer Portfolio",
  description:
    "Portfolio of Sahas Hasaranga — Software Developer specializing in Flutter, React, Next.js, and Full-Stack Development.",
  openGraph: {
    title: "Sahas Hasaranga | Software Developer Portfolio",
    description:
      "Passionate Software Developer specializing in Flutter, React, and Full-Stack Development. Explore 12+ real-world Mobile, Web & ML projects.",
    type: "website",
    images: [
      {
        url: "profile.jpg",
        width: 1024,
        height: 1024,
        alt: "Sahas Hasaranga — Software Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sahas Hasaranga | Software Developer Portfolio",
    description:
      "Software Developer specializing in Flutter, React, Next.js, and Full-Stack Development.",
    images: ["profile.jpg"],
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored === 'dark' || stored === 'light' ? stored : (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
