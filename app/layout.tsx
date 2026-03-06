import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import { SideMenu } from "@/components/layout/SideMenu";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Domus — Gerenciamento Residencial",
  description:
    "Gerencie as finanças do seu lar: pessoas, categorias, transações e relatórios.",
  generator: "v0.app",
};

export const viewport: Viewport = {
  themeColor: "#0f172a",
  userScalable: true,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
        <div className="flex h-screen overflow-hidden">
          {/* Sidebar — visível apenas em md+ */}
          <div className="hidden md:flex md:shrink-0">
            <SideMenu />
          </div>

          {/* Conteúdo principal */}
          <div className="flex flex-1 flex-col overflow-hidden">
            <Navbar />
            <main
              className="flex-1 overflow-y-auto p-4 md:p-6"
              id="main-content"
            >
              {children}
            </main>
          </div>
        </div>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
