import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeToggle } from "@/components/ThemeToggle";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "InfinityGO Guias",
    template: "%s | InfinityGO Guias",
  },
  description: "Seus guias e tutoriais da Infinity em um só lugar.",
  applicationName: "InfinityGO Guias",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "InfinityGO Guias",
    title: "InfinityGO Guias",
    description: "Guias dos aplicativos e serviços oferecidos pela InfinityGO.",
  },
  alternates: { canonical: "/" },
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          {children}
          <ThemeToggle />
        </ThemeProvider>
      </body>
    </html>
  );
}
