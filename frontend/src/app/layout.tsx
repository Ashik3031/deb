import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { PwaRegistrar } from "@/components/providers/PwaRegistrar";
import { FloatingChatWidgets } from "@/components/widgets/FloatingChatWidgets";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "DebZero — Journey Towards Zero Debt | UAE Debt Advisory",
    template: "%s | DebZero UAE",
  },
  description:
    "A smarter, confidential approach to understanding, managing, and resolving your financial commitments in the UAE.",
  applicationName: "DebZero",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "DebZero",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#020B1C",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} dark`}
    >
      <body className="min-h-dvh bg-[#020B1C] text-[#F7FAFF] antialiased selection:bg-[#00D9FF]/30 selection:text-[#F7FAFF]">
        <AuthProvider>
          <ToastProvider>
            <PwaRegistrar />
            {children}
            <FloatingChatWidgets />
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
