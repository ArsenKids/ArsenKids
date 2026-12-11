import MemoryGameMenu from "@/components/games/memory/menu"
import { Metadata } from "next"
import { absoluteURL, getOgImage } from "@/lib/utils";
import { createMetaAlternates } from "@/lib/helpers";
import { getServerTranslation } from "@/i18n/server";

export const generateMetadata = async(): Promise<Metadata> => {
     const {t} = await getServerTranslation("games","memory");
     const {t: gamesTxt} = await getServerTranslation("games")
     return {
          title: t("title"),
          alternates: createMetaAlternates("/games/memory"),
          openGraph: {
               title: t("title"),
               url: absoluteURL("/games/memory"),
               siteName: `ArsenKids ${gamesTxt("metaTitle")}`,
               type: "website",
               images: {
                    url: getOgImage(),
                    width: 1200,
                    height: 630
               }
          },
          twitter: {
               title: t("title"),
               card: "summary_large_image",
               images: [{
                    url: getOgImage(),
                    width: 1200,
                    height: 630
               }]
          }
     }
}

export default function MemoryMenu(){
     return (
          <MemoryGameMenu/>
     )
}