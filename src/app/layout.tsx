import Providers from "@/components/providers/QueryProvider";
import { RepositoryProvider } from "@/context/RepositoryContext";
import { CodeViewerProvider } from "@/context/CodeViewerContext";
import type { Metadata } from "next";
import { DM_Sans, Geist_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { SidebarProvider } from "@/context/SidebarContext";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Codebase Assistant · Developer Surface",
  description: "AI-powered repository assistant",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${manrope.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0b1020] text-[#e8edf5]">
        <Providers>
            <RepositoryProvider>
                <SidebarProvider>
                    <CodeViewerProvider>
                        {children}
                    </CodeViewerProvider>
                </SidebarProvider>
            </RepositoryProvider>
        </Providers>
      </body>
    </html>
  );
}
