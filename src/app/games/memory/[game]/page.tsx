import MemoryGame from "@/components/games/memory"
import { PAIRS_LINKS } from "@/lib/constants";
import { MemoryCardParams } from "@/lib/types/games";
import { MemoryGameLinks } from "@/lib/types/enums";
import { absoluteURL, getOgImage } from "@/lib/utils";
import { Metadata } from "next"
import { getServerTranslation } from "@/i18n/server";
import { notFound } from "next/navigation";
import { createMetaAlternates } from "@/lib/helpers";

interface PageProps{
     params: Promise<{game: MemoryGameLinks}>,
}

export async function generateStaticParams() {
     return PAIRS_LINKS.map(game=>({game}))
}

export const generateMetadata = async({params}: PageProps): Promise<Metadata> => {
     const {game} = await params;
     if(!PAIRS_LINKS.find(val=>val===game)) return notFound();
     const {t} = await getServerTranslation("games","memory")
     const {t: gamesTxt} = await getServerTranslation("games")
     return {
          title: t("gameTitle",{title: t(`pairs.${game}`)}),
          alternates: createMetaAlternates(`/games/memory/${game}`),
          openGraph: {
               title: t("gameTitle",{title: t(`pairs.${game}`)}),
               url: absoluteURL(`/games/memory/${game}`),
               siteName: `ArsenKids ${gamesTxt("metaTitle")}`,
               type: "website",
               images: {
                    url: getOgImage(),
                    width: 1200,
                    height: 630
               }
          },
          twitter: {
               title: t("gameTitle",{title: t(`pairs.${game}`)}),
               card: "summary_large_image",
               images: [{
                    url: getOgImage(),
                    width: 1200,
                    height: 630
               }]
          }
     }
}

export default async function Memory({params}: PageProps){
     const {game} = await params;
     if(!PAIRS_LINKS.find(val=>val===game)) notFound();
     return (
          <MemoryGame
               type={game as MemoryCardParams}
          />
     )
}