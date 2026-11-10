import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://akash-khiste.github.io"),
  title: "Akash Khiste | Senior Software Engineer",
  description:
    "Senior Software Engineer with 8+ years taking full-stack products from zero to production at enterprise scale: platform architecture, performance engineering, and AI-native engineering.",
  authors: [{ name: "Akash Khiste" }],
  keywords: [
    "Akash Khiste",
    "Senior Software Engineer",
    "Frontend Architecture",
    "Graph Visualization",
    "Enterprise Web Applications",
    "Internal Platforms",
    "React",
    "TypeScript",
    "Next.js",
    "KeyLines",
    "Cytoscape.js",
    "Backend for Frontend",
    "Microfrontends",
    "Go",
    "Performance Engineering",
    "AI-Native Engineering",
  ],
  openGraph: {
    title: "Akash Khiste | Senior Software Engineer",
    description:
      "Platforms other teams build on, complex systems made fast, and AI-native engineering. Senior Software Engineer, Dallas, TX.",
    url: "https://akash-khiste.github.io",
    siteName: "Akash Khiste Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Akash Khiste | Senior Software Engineer",
    description:
      "Platform architecture, performance engineering, full-stack delivery, and AI-native engineering.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
