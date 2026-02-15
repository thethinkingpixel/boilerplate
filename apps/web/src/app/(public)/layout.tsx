import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  openGraph: {
    type: "website",
    title: "Boilerplate App",
    description:
      "A modern full-stack boilerplate",
    url: "https://example.com",
    siteName: "Boilerplate",
  },
  twitter: {
    card: "summary_large_image",
    title: "Boilerplate App",
    description:
      "A modern full-stack boilerplate",
  },
};

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <Toaster />
      <div className="background-color font-sans">
        {children}
      </div>
    </ThemeProvider>
  );
}
