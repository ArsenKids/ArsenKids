import "i18next";
import website from "@i18n/hy/website.json";
import games from "@i18n/hy/games.json";
import common from "@i18n/hy/common.json";
import validation from "@i18n/hy/validation.json"
import christmasGames from "@i18n/hy/christmas-games.json"

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "common";
    resources: {
      common: typeof common;
      website: typeof website;
      games: typeof games;
      validation: typeof validation;
      "christmas-games": typeof christmasGames
    };
  }
}