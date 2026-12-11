import PuzzleGame from "@/components/games/puzzle"
import { CHRISTMAS_PUZZLE_LINKS } from "@/lib/constants"
import { ChristmasPuzzleLinks } from "@/lib/types/enums";
import { absoluteURL } from "@/lib/utils";
import { Metadata } from "next"
import { getServerTranslation } from "@/i18n/server";
import { notFound } from "next/navigation";
import { createMetaAlternates } from "@/lib/helpers";

interface PageProps{
     params: Promise<{image: ChristmasPuzzleLinks}>,
}

export async function generateStaticParams() {
     return CHRISTMAS_PUZZLE_LINKS.map(image=>({image}))
}

export const generateMetadata = async({params}: PageProps): Promise<Metadata> => {
     const {image} = await params;
     if(!CHRISTMAS_PUZZLE_LINKS.find(val=>val===image)) return notFound();
     const {t} = await getServerTranslation("christmas-games","puzzle")
     const {t: gamesTxt} = await getServerTranslation("games")
     return {
          title: t("gameTitle",{title: t(`games.${image}`)}),
          alternates: createMetaAlternates(`/games/christmas/puzzle/${image}`),
          openGraph: {
               title: t("gameTitle",{title: t(`games.${image}`)}),
               url: absoluteURL(`/games/christmas/puzzle/${image}`),
               siteName: `ArsenKids ${gamesTxt("metaTitle")}`,
               type: "website",
               images: {
                    url: absoluteURL("/og/og-christmas.png"),
                    width: 1200,
                    height: 630
               }
          },
          twitter: {
               title: t("gameTitle",{title: t(`games.${image}`)}),
               card: "summary_large_image",
               images: [{
                    url: absoluteURL("/og/og-christmas.png"),
                    width: 1200,
                    height: 630
               }]
          }
     }
}

export default async function Puzzle({params}: PageProps){
     const {image} = await params;
     if(!CHRISTMAS_PUZZLE_LINKS.find(val=>val===image)) notFound();
     return (
          <PuzzleGame
               shape={image}
               christmas
          />
     )
}