import GuessWordGame from "@/components/games/guess-word";
import { Metadata } from "next";
import { getServerTranslation } from "@/i18n/server";
import { absoluteURL, getOgImage } from "@/lib/utils";
import { createMetaAlternates } from "@/lib/helpers";
import { getWords } from "@/lib/helpers/data";

export const generateMetadata = async(): Promise<Metadata> => {
     const {t} = await getServerTranslation("games","guess-word");
     const {t: gamesTxt} = await getServerTranslation("games")
     return {
          title: t("title"),
          alternates: createMetaAlternates("/games/guess-word"),
          openGraph: {
               title: t("title"),
               url: absoluteURL("/games/guess-word"),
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

export default async function GuessWord(){
     const words = await getWords();
     return (
          <GuessWordGame words={words}/>
     )
}