import { defaultLocale } from "./config";
import { LangCodeType } from "./types";
import { getServerTranslation } from "./server";

export async function getLocale() {
     const { i18n } = await getServerTranslation();
     const locale = (i18n.resolvedLanguage || i18n.language || defaultLocale) as LangCodeType;
     return { locale };
}