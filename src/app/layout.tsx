import type { Metadata, Viewport } from "next";
import { Raleway } from "next/font/google";
import localFont from "next/font/local"
import "./globals.css";
import { KEYWORDS } from "@/lib/constants";
import { absoluteURL, getOgImage } from "@/lib/utils";
import { Toaster } from "@/components/shadcn-ui/sonner";
import { createMetaAlternates } from "@/lib/helpers";
import { getServerTranslation } from "@/i18n/server";
import { LangCodeType } from "@/i18n/types";
import I18nProvider from "@/i18n/provider";
import { getLocale } from "@/i18n/get-locale";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["cyrillic","latin","cyrillic-ext","latin-ext"],
  display: 'swap'
})

const kamar = localFont({
  src: "./fonts/kamar.ttf",
  variable: "--font-kamar",
  display: "swap",
  preload: true
})

export type LocaleLayoutProps = {
  children: React.ReactNode;
};

export const generateMetadata = async(): Promise<Metadata> => {
  const {locale} = await getLocale()
  const {t} = await getServerTranslation(undefined,undefined,locale as LangCodeType)
  return {
    metadataBase: new URL(absoluteURL()),
    title: {
      absolute: t("mainTitle"),
      template: "%s | ArsenKids"
    },
    description: t("mainDesc"),
    alternates: createMetaAlternates(),
    authors: {
      name: "ArsenKids",
      url: "https://youtube.com/@ArsenKids"
    },
    applicationName: "ArsenKids",
    icons: {
      icon: [
        { url: "/favicon.ico", type: "image/x-icon"},
        { url: "/apple-icon.png", sizes: "192x192", type: "image/png" },
      ],
      apple: "/apple-icon.png"
    },
    keywords: KEYWORDS,
    openGraph: {
      title: t("mainTitle"),
      description: t("mainDesc"),
      url: absoluteURL("/"),
      locale,
      siteName: "ArsenKids",
      type: "website",
      images: {
        url: getOgImage(),
        width: 1200,
        height: 630
      }
    },
    twitter: {
      title: t("mainTitle"),
      description: t("mainDesc"),
      card: "summary_large_image",
      images: [{
        url: getOgImage(),
        width: 1200,
        height: 630
      }]
    },
    verification: {
      google: "bVrBx7_N7HVVVrC3gk9CwfbykFwxjjIUSM_Je6SEfkE" 
    }
  }
};

export const viewport: Viewport = {
  themeColor: "#82b6ff"
}

export default async function RootLayout({children}: LocaleLayoutProps) {
  const {locale} = await getLocale()
  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${kamar.variable} ${raleway.variable} antialiased`}
      >
        <I18nProvider>
          {children}
          <Toaster
            position="bottom-center"
            richColors
            closeButton
            duration={2500}
            
          />
        </I18nProvider>
      </body>
    </html>
  );
}
