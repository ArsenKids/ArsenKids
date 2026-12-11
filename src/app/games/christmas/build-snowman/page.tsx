import GameBuildSnowman from "@/components/games/christmas/build-snowman";
import { absoluteURL } from "@/lib/utils";
import { Metadata } from "next";
import { getServerTranslation } from "@/i18n/server";
import { createMetaAlternates } from "@/lib/helpers";

export const generateMetadata = async(): Promise<Metadata> => {
     const {t} = await getServerTranslation("christmas-games","build-snowman");
     const {t: gameTxt} = await getServerTranslation("games")
     return {
          title: t("title"),
          openGraph: {
               title: t("title"),
               url: absoluteURL("/games/christmas/build-snowman"),
               siteName: `ArsenKids ${gameTxt("metaTitle")}`,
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
          alternates: createMetaAlternates("/games/christmas/build-snowman"),
     }
}

export default function BuildSnowman(){
     return (
          <GameBuildSnowman/>
     )
}