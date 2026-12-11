import NotFoundContent from "@/components/layout/404-page";
import { getServerTranslation } from "@/i18n/server";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
     const {t} = await getServerTranslation(undefined,"notFound");
     return {
          title: t("title"),
          description: t("description"),
          icons: {
               icon: "/error.ico",
          }
     }
}
export default function NotFound(){
     return (
          <NotFoundContent/>
     )
}