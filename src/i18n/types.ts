import { NamespaceKeys, NestedKeyOf, useTranslations } from "next-intl";
import hyCommon from "../../i18n/hy/common.json";
import hyGames from "../../i18n/hy/games.json"
import hyWebsite from "../../i18n/hy/website.json"
import { messages } from "./config";

export type MessageSchema = (
     typeof hyCommon &
     typeof hyGames &
     typeof hyWebsite
)
export type Messages = typeof messages[number]

export type LangCodeType = 'en' | 'hy' | 'ru';
export type CountryCodeType = 'us' | 'am' | 'ru';
export interface ILanguage{
     code: LangCodeType,
     countryCode: CountryCodeType,
     label: string
}

type TranslationNS = NamespaceKeys<MessageSchema,NestedKeyOf<MessageSchema>>
export type TFunction<T extends TranslationNS> = ReturnType<typeof useTranslations<T>>