import GuessNumberGame from "@/components/games/guess-number";
import { Metadata } from "next";
import { getServerTranslation } from "@/i18n/server";
import { absoluteURL, getOgImage } from "@/lib/utils";
import { createMetaAlternates } from "@/lib/helpers";

export const generateMetadata = async(): Promise<Metadata> => {
     const {t} = await getServerTranslation("games","guess-number");
     const {t: gamesTxt} = await getServerTranslation("games")
     return {
          title: t("title"),
          alternates: createMetaAlternates("/games/guess-number"),
          openGraph: {
               title: t("title"),
               url: absoluteURL("/games/guess-number"),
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

export default function GuessNumber(){
     return (
          <GuessNumberGame/>
     )
}