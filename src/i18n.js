import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import fr from "./locales/fr.json";
import pt from "./locales/pt.json";
import id from "./locales/id.json";
import jp from "./locales/jp.json";
import cn from "./locales/cn.json";
import kr from "./locales/kr.json";
import moroccoAr from "./locales/ar.json";
import moroccoZgh from "./locales/zgh.json";
import explorerEn from "./locales/explorer.en.json";
import explorerId from "./locales/explorer.id.json";

const STORAGE_LANG_KEY = "linglultura_lang";

function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
    if (
      saved === "id" ||
      saved === "en" ||
      saved === "fr" ||
      saved === "pt" ||
      saved === "jp" ||
      saved === "cn" ||
      saved === "kr"
    ) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return "id";
}

export const resources = {
  en: { translation: { ...en, explorer: explorerEn } },
  fr: { translation: { ...fr, explorer: explorerEn } },
  pt: { translation: { ...pt, explorer: explorerEn } },
  id: { translation: { ...id, explorer: explorerId } },
  jp: { translation: { ...jp, explorer: explorerEn } },
  cn: { translation: { ...cn, explorer: explorerEn } },
  kr: { translation: { ...kr, explorer: explorerEn } },
  ar: { translation: { ...moroccoAr, explorer: explorerEn } },
  zgh: { translation: { ...moroccoZgh, explorer: explorerEn } },
};

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    lng: getInitialLanguage(),
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
  });
} else {
  Object.entries(resources).forEach(([lng, bundle]) => {
    i18n.addResourceBundle(lng, "translation", bundle.translation, true, true);
  });
}

i18n.on("languageChanged", (lng) => {
  try {
    window.localStorage.setItem(STORAGE_LANG_KEY, lng);
    document.documentElement.lang = lng === "id" ? "id" : lng;
  } catch {
    // ignore storage errors
  }
});

if (import.meta.hot) {
  import.meta.hot.accept(
    [
      "./locales/en.json",
      "./locales/fr.json",
      "./locales/pt.json",
      "./locales/id.json",
      "./locales/jp.json",
      "./locales/cn.json",
      "./locales/kr.json",
      "./locales/ar.json",
      "./locales/zgh.json",
      "./locales/explorer.en.json",
      "./locales/explorer.id.json",
    ],
    ([
      nextEn,
      nextFr,
      nextPt,
      nextId,
      nextJp,
      nextCn,
      nextKr,
      nextMoroccoAr,
      nextMoroccoZgh,
      nextExpEn,
      nextExpId,
    ]) => {
      const expEn = nextExpEn?.default || explorerEn;
      const expId = nextExpId?.default || explorerId;
      if (nextEn)
        i18n.addResourceBundle(
          "en",
          "translation",
          { ...nextEn.default, explorer: expEn },
          true,
          true,
        );
      if (nextFr)
        i18n.addResourceBundle(
          "fr",
          "translation",
          { ...nextFr.default, explorer: expEn },
          true,
          true,
        );
      if (nextPt)
        i18n.addResourceBundle(
          "pt",
          "translation",
          { ...nextPt.default, explorer: expEn },
          true,
          true,
        );
      if (nextId)
        i18n.addResourceBundle(
          "id",
          "translation",
          { ...nextId.default, explorer: expId },
          true,
          true,
        );
      if (nextJp)
        i18n.addResourceBundle(
          "jp",
          "translation",
          { ...nextJp.default, explorer: expEn },
          true,
          true,
        );
      if (nextCn)
        i18n.addResourceBundle(
          "cn",
          "translation",
          { ...nextCn.default, explorer: expEn },
          true,
          true,
        );
      if (nextKr)
        i18n.addResourceBundle(
          "kr",
          "translation",
          { ...nextKr.default, explorer: expEn },
          true,
          true,
        );
      if (nextMoroccoAr)
        i18n.addResourceBundle(
          "ar",
          "translation",
          { ...nextMoroccoAr.default, explorer: expEn },
          true,
          true,
        );
      if (nextMoroccoZgh)
        i18n.addResourceBundle(
          "zgh",
          "translation",
          { ...nextMoroccoZgh.default, explorer: expEn },
          true,
          true,
        );
      i18n.changeLanguage(i18n.resolvedLanguage || i18n.language || "id");
    },
  );
}

export default i18n;
