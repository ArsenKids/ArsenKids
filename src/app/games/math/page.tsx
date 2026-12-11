import MathGame from "@/components/games/math";
import { Metadata } from "next";
import { getServerTranslation } from "@/i18n/server";
import { absoluteURL, getOgImage } from "@/lib/utils";
import { createMetaAlternates } from "@/lib/helpers";

export const generateMetadata = async(): Promise<Metadata> => {
     const {t} = await getServerTranslation("games","math");
     const {t: gamesTxt} = await getServerTranslation("games")
     return {
          title: t("title"),
          alternates: createMetaAlternates("/games/math"),
          openGraph: {
               title: t("title"),
               url: absoluteURL("/games/math"),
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

export default function Math(){
     return (
          <MathGame/>
     )
}