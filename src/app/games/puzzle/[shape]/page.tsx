import PuzzleGame from "@/components/games/puzzle"
import { PUZZLE_LINKS } from "@/lib/constants"
import { PuzzleLinks } from "@/lib/types/enums";
import { absoluteURL, getOgImage } from "@/lib/utils";
import { Metadata } from "next"
import { getServerTranslation } from "@/i18n/server";
import { notFound } from "next/navigation";
import { createMetaAlternates } from "@/lib/helpers";

interface PageProps{
     params: Promise<{shape: PuzzleLinks}>,
}

export async function generateStaticParams() {
     return PUZZLE_LINKS.map(shape=>({shape}))
}

export const generateMetadata = async({params}: PageProps): Promise<Metadata> => {
     const {shape} = await params;
     if(!PUZZLE_LINKS.find(val=>val===shape)) return notFound();
     const {t} = await getServerTranslation("games","puzzle");
     const {t: gamesTxt} = await getServerTranslation("games")
     return {
          title: t("gameTitle",{title: t(`games.${shape}`)}),
          alternates: createMetaAlternates(`/games/puzzle/${shape}`),
          openGraph: {
               title: t("gameTitle",{title: t(`games.${shape}`)}),
               url: absoluteURL(`/games/puzzle/${shape}`),
               siteName: `ArsenKids ${gamesTxt("metaTitle")}`,
               type: "website",
               images: {
                    url: getOgImage(),
                    width: 1200,
                    height: 630
               }
          },
          twitter: {
               title: t("gameTitle",{title: t(`games.${shape}`)}),
               card: "summary_large_image",
               images: [{
                    url: getOgImage(),
                    width: 1200,
                    height: 630
               }]
          }
     }
}

export default async function Puzzle({params}: PageProps){
     const {shape} = await params;
     if(!PUZZLE_LINKS.find(val=>val===shape)) notFound();
     return (
          <PuzzleGame
               shape={shape}
          />
     )
}