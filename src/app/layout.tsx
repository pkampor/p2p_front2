import { api } from "@/api/server";
import Header from "@/components/Header";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mikassa",
  description: "Mikassa frontend",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const theme = await api.auth.getTheme();
  const isAuthenticated = await api.auth.isAuthenticated();
  const messages = await getMessages();

  return (
    <html lang="en" data-theme={theme}>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <NextIntlClientProvider messages={messages}>
          <header className="topbar">
            <div className="brand">Mikassa</div>
            <Header isAuthenticated={isAuthenticated} />
          </header>
          {children}
          <footer className="footer">© Mikassa</footer>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
