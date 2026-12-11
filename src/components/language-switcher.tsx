"use client"
import { 
     Select,
     SelectContent,
     SelectItem,
     SelectTrigger,
     SelectValue
} from "@/components/shadcn-ui/select";
import { CircleFlag } from 'react-circle-flags'
import { usePathname, useRouter } from "next/navigation"
import { useTransition } from "react";
import { languages } from "@/i18n/config";
import { LangCodeType } from "@/i18n/types";
import { useTranslation } from "react-i18next";
import { useLocale } from "@/i18n/locale";

interface LangSwitcherSelectProps{
     children: React.ReactNode,
     defaultValue: LangCodeType,
     label: string
}
function LangSwitcherSelect({children,defaultValue,label}: LangSwitcherSelectProps){
     const {i18n} = useTranslation()
     const onValueChange = (value: LangCodeType) => i18n.changeLanguage(value)
     return (
          <Select defaultValue={defaultValue} onValueChange={onValueChange}>
               <SelectTrigger className="font-sans! bg-background/20">
                    <SelectValue placeholder={label} />
               </SelectTrigger>
               <SelectContent className="font-sans!">
                    {children}
               </SelectContent>
          </Select>
     )
}

export default function LanguageSwitcher(){
     const {t} = useTranslation();
     const {locale} = useLocale();
     return (
          <LangSwitcherSelect defaultValue={locale} label={t("langSwitcherLabel")}>
               {languages.map(lang=>(
                    <SelectItem value={lang.code} key={lang.code} className="gap-3">
                         <CircleFlag countryCode={lang.countryCode} className="size-4"/>
                         {lang.label}
                    </SelectItem>
               ))}
          </LangSwitcherSelect>
     )
}