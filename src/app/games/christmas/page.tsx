import ChristmasGamesHub from "@/components/pages/christmas-games-hub";
import { absoluteURL } from "@/lib/utils";
import { Metadata } from "next";
import { getServerTranslation } from "@/i18n/server";
import { createMetaAlternates } from "@/lib/helpers";
import { getGames } from "@/lib/helpers/data";

export const generateMetadata = async(): Promise<Metadata> => {
     const {t} = await getServerTranslation("christmas-games");
     const {t: gamesTxt} = await getServerTranslation("games")
     return {
          title: t("title"),
          openGraph: {
               title: t("title"),
               url: absoluteURL("/games/christmas"),
               siteName: `ArsenKids ${gamesTxt("metaTitle")}`,
               type: "website",
               images: {
                    url: absoluteURL("/og/og-christmas.png"),
                    width: 1200,
                    height: 630
               }
          },
          twitter: {
               title: t("title"),
               card: "summary_large_image",
               images: [{
                    url: absoluteURL("/og/og-christmas.png"),
                    width: 1200,
                    height: 630
               }]
          },
          alternates: createMetaAlternates("/games/christmas"),
     }
}

export default async function ChristmasGames(){
     const games = await getGames("christmas")
     return (
          <ChristmasGamesHub games={games}/>
     )
}