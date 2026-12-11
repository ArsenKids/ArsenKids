import MemoryGame from "@/components/games/memory";
import { absoluteURL } from "@/lib/utils";
import { Metadata } from "next";
import { getServerTranslation } from "@/i18n/server";
import { createMetaAlternates } from "@/lib/helpers";

export const generateMetadata = async(): Promise<Metadata> => {
     const {t} = await getServerTranslation("games","memory");
     const {t: gamesTxt} = await getServerTranslation("games")
     return {
          title: t("gameTitle",{title: t("pairs.christmas")}),
          openGraph: {
               title: t("gameTitle",{title: t("pairs.christmas")}),
               url: absoluteURL("/games/christmas/memory-game"),
               siteName: `ArsenKids ${gamesTxt("metaTitle")}`,
               type: "website",
               images: {
                    url: absoluteURL("/og/og-christmas.png"),
                    width: 1200,
                    height: 630
               }
          },
          twitter: {
               title: t("gameTitle",{title: t("pairs.christmas")}),
               card: "summary_large_image",
               images: [{
                    url: absoluteURL("/og/og-christmas.png"),
                    width: 1200,
                    height: 630
               }]
          },
          alternates: createMetaAlternates("/games/christmas/memory-game"),
     }
}

export default async function ChristmasMemory(){
     return (
          <MemoryGame type="christmas"/>
     )
}