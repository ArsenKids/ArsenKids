import { GAME_KEYWORDS, KEYWORDS } from "@/lib/constants";
import { Metadata } from "next";
import { getServerTranslation } from "@/i18n/server";
import { absoluteURL, getOgImage } from "@/lib/utils";
import { LocaleLayoutProps } from "@/app/layout";
import { createMetaAlternates } from "@/lib/helpers";

export const generateMetadata = async(): Promise<Metadata> => {
     const {t} = await getServerTranslation("games")
     return {
          title: t("metaTitle"),
          description: t("metaDesc"),
          keywords: [...GAME_KEYWORDS, ...KEYWORDS],
          alternates: createMetaAlternates("/games"),
          openGraph: {
               title: t("title"),
               description: t("metaDesc"),
               url: absoluteURL("/games"),
               siteName: `ArsenKids ${t("metaTitle")}`,
               type: "website",
               images: {
                    url: getOgImage(),
                    width: 1200,
                    height: 630
               }
          },
          twitter: {
               title: t("title"),
               description: t("metaDesc"),
               card: "summary_large_image",
               images: [{
                    url: getOgImage(),
                    width: 1200,
                    height: 630
               }]
          }
     }
};

export default function RootLayout({children}: LocaleLayoutProps){
     return children
}