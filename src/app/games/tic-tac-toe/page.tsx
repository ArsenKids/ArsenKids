import GameXO from "@/components/games/tic-tac-toe";
import { absoluteURL, getOgImage } from "@/lib/utils";
import { Metadata } from "next";
import { getServerTranslation } from "@/i18n/server";
import { createMetaAlternates } from "@/lib/helpers";

export const generateMetadata = async(): Promise<Metadata> => {
     const {t} = await getServerTranslation("games","tic-tac-toe");
     const {t: gamesTxt} = await getServerTranslation("games")
     return {
          title: t("title"),
          alternates: createMetaAlternates("/games/tic-tac-toe"),
          openGraph: {
               title: t("title"),
               url: absoluteURL("/games/tic-tac-toe"),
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

export default function TicTacToe(){
     return (
          <GameXO/>
     )
}