import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { DemoProvider } from "@/context/DemoContext";
import { ToastContainer } from "@/components/ui/ToastContainer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AegisPulse | Enterprise Personal Safety & Tracking Platform",
  description:
    "Interactive frontend prototype for personal & family safety, live GPS tracking, SOS emergency response, smart QR safety, anti-theft, and fleet administration.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#060913] text-slate-100 font-sans selection:bg-blue-500/30 selection:text-blue-100">
        <DemoProvider>
          {children}
          <ToastContainer />
        </DemoProvider>
      </body>
    </html>
  );
}
