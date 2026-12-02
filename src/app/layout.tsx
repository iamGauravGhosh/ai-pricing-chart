import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Model Pricing Chart - Compare Input & Output Costs",
  description: "Interactive chart comparing input and output data costs across different AI models including GPT-4, Claude, Gemini, and more. Visualize pricing trends and make informed decisions.",
  keywords: ["AI pricing", "GPT-4", "Claude", "Gemini", "DeepSeek", "AI models", "cost comparison", "input tokens", "output tokens", "pricing chart"],
  authors: [{ name: "AI Pricing Chart" }],
  creator: "AI Pricing Chart",
  publisher: "AI Pricing Chart",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://model-pricing-chart.vercel.app/"),
  openGraph: {
    title: "AI Model Pricing Chart - Compare Input & Output Costs",
    description: "Interactive chart comparing input and output data costs across different AI models. Visualize pricing trends and make informed decisions.",
    url: "https://model-pricing-chart.vercel.app/",
    siteName: "AI Pricing Chart",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AI Model Pricing Chart",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Model Pricing Chart - Compare Input & Output Costs",
    description: "Interactive chart comparing input and output data costs across different AI models. Visualize pricing trends and make informed decisions.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
