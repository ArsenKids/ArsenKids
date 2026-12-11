"use client"
import PageLayout from "@/components/layout";
import GamesSection from "@/components/sections/games";
import HeroSection from "@/components/sections/hero";
import { ICard } from "@/lib/types";
import { useTranslation } from "react-i18next";

interface GamesHubProps{
     games: ICard<"game">[]
}
export default function GamesHub({games}: GamesHubProps){
     const {t} = useTranslation("games")
     return (
          <PageLayout>
               <HeroSection
                    title={t("title")}
                    description={t("desc")}
                    link="#main-games"
                    linkText={t("startPlaying")}
               />
               <GamesSection games={games}/>
          </PageLayout>
     )
}