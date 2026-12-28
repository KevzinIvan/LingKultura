import { createInstance } from "i18next";
import { useMemo } from "react";
import { I18nextProvider } from "react-i18next";
import { resources } from "../i18n";

const countryLanguages = {
  america: ["id"],
  australia: ["id"],
  brazil: ["pt"],
  china: ["cn"],
  france: ["fr"],
  indonesia: ["id"],
  japan: ["jp"],
  korea: ["kr"],
  morocco: ["ar", "zgh"],
};

const countryInstances = new Map();

function getCountryInstance(country) {
  const countryLanguageCodes = countryLanguages[country];
  if (!countryLanguageCodes) {
    throw new Error(`Unsupported country language configuration: ${country}`);
  }

  if (countryInstances.has(country)) {
    return countryInstances.get(country);
  }

  const storageKey = `lingkultura_country_language_${country}`;
  let savedLanguage;
  try {
    savedLanguage = window.localStorage.getItem(storageKey);
  } catch {
    savedLanguage = null;
  }

  const supportedLanguages = ["en", ...countryLanguageCodes];
  const language = supportedLanguages.includes(savedLanguage)
    ? savedLanguage
    : "en";
  const instance = createInstance();
  instance.init({
    resources,
    lng: language,
    fallbackLng: "en",
    supportedLngs: supportedLanguages,
    load: "currentOnly",
    interpolation: {
      escapeValue: false,
    },
  });
  instance.on("languageChanged", (nextLanguage) => {
    try {
      window.localStorage.setItem(storageKey, nextLanguage);
    } catch {
      // Keep the current session language when browser storage is unavailable.
    }
  });

  countryInstances.set(country, instance);
  return instance;
}

function CountryLanguageProvider({ country, children }) {
  const i18n = useMemo(() => getCountryInstance(country), [country]);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}

export default CountryLanguageProvider;
