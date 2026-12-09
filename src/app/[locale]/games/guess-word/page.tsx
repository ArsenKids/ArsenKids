import GuessWordGame from "@/components/games/guess-word";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { LocaleLayoutProps } from "../../layout";
import { absoluteLink, getOgImage } from "@/lib/utils";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { createMetaAlternates } from "@/lib/helpers";
import { getWords } from "@/lib/helpers/data";

export const generateMetadata = async({params}: LocaleLayoutProps): Promise<Metadata> => {
     const {locale} = await params
     if (!hasLocale(routing.locales, locale)) return notFound()
     const t = await getTranslations("guess-word");
     const gamesTxt = await getTranslations("games")
     return {
          title: t("title"),
          alternates: createMetaAlternates(locale,"/games/guess-word"),
          openGraph: {
               title: t("title"),
               url: absoluteLink(locale,"/games/guess-word"),
               locale,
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