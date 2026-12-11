import PuzzleGameMenu from "@/components/games/puzzle/menu"
import { absoluteURL } from "@/lib/utils";
import { Metadata } from "next"
import { createMetaAlternates } from "@/lib/helpers";
import { getServerTranslation } from "@/i18n/server";

export const generateMetadata = async(): Promise<Metadata> => {
     const {t} = await getServerTranslation("christmas-games","puzzle");
     return {
          title: t("title"),
          openGraph: {
               title: t("title"),
               url: absoluteURL("/games/christmas/puzzle"),
               siteName: "ArsenKids Games",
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
          alternates: createMetaAlternates("/games/christmas/puzzle"),
     }
}

export default function PuzzleMenu(){
     return (
          <PuzzleGameMenu christmas />
     )
}