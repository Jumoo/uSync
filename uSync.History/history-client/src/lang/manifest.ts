const localization: UmbExtensionManifest = {
  type: "localization",
  alias: "usync.history.localisation",
  name: "uSync History",
  js: () => import("./en.js"),
  meta: {
    culture: "en",
  },
};

const translations: Array<UmbExtensionManifest> = [
  {
    type: "localization",
    alias: "usync.history.localisation.ar",
    name: "uSync History (Arabic)",
    js: () => import("./ar.js"),
    meta: {
      culture: "ar",
      direction: "rtl",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.bs",
    name: "uSync History (Bosnian)",
    js: () => import("./bs.js"),
    meta: {
      culture: "bs",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.cs",
    name: "uSync History (Czech)",
    js: () => import("./cs.js"),
    meta: {
      culture: "cs",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.cy",
    name: "uSync History (Welsh)",
    js: () => import("./cy.js"),
    meta: {
      culture: "cy",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.da",
    name: "uSync History (Danish)",
    js: () => import("./da.js"),
    meta: {
      culture: "da",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.de",
    name: "uSync History (German)",
    js: () => import("./de.js"),
    meta: {
      culture: "de",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.es",
    name: "uSync History (Spanish)",
    js: () => import("./es.js"),
    meta: {
      culture: "es",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.fr",
    name: "uSync History (French)",
    js: () => import("./fr.js"),
    meta: {
      culture: "fr",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.he",
    name: "uSync History (Hebrew)",
    js: () => import("./he.js"),
    meta: {
      culture: "he",
      direction: "rtl",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.hr",
    name: "uSync History (Croatian)",
    js: () => import("./hr.js"),
    meta: {
      culture: "hr",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.it",
    name: "uSync History (Italian)",
    js: () => import("./it.js"),
    meta: {
      culture: "it",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.ja",
    name: "uSync History (Japanese)",
    js: () => import("./ja.js"),
    meta: {
      culture: "ja",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.ko",
    name: "uSync History (Korean)",
    js: () => import("./ko.js"),
    meta: {
      culture: "ko",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.nb",
    name: "uSync History (Norwegian Bokmål)",
    js: () => import("./nb.js"),
    meta: {
      culture: "nb",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.nl",
    name: "uSync History (Dutch)",
    js: () => import("./nl.js"),
    meta: {
      culture: "nl",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.pl",
    name: "uSync History (Polish)",
    js: () => import("./pl.js"),
    meta: {
      culture: "pl",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.pt",
    name: "uSync History (Portuguese)",
    js: () => import("./pt.js"),
    meta: {
      culture: "pt",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.ptbr",
    name: "uSync History (Portuguese (Brazil))",
    js: () => import("./pt-br.js"),
    meta: {
      culture: "pt-br",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.ro",
    name: "uSync History (Romanian)",
    js: () => import("./ro.js"),
    meta: {
      culture: "ro",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.ru",
    name: "uSync History (Russian)",
    js: () => import("./ru.js"),
    meta: {
      culture: "ru",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.sv",
    name: "uSync History (Swedish)",
    js: () => import("./sv.js"),
    meta: {
      culture: "sv",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.tr",
    name: "uSync History (Turkish)",
    js: () => import("./tr.js"),
    meta: {
      culture: "tr",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.uk",
    name: "uSync History (Ukrainian)",
    js: () => import("./uk.js"),
    meta: {
      culture: "uk",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.vi",
    name: "uSync History (Vietnamese)",
    js: () => import("./vi.js"),
    meta: {
      culture: "vi",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.zh",
    name: "uSync History (Chinese (Simplified))",
    js: () => import("./zh.js"),
    meta: {
      culture: "zh",
    },
  },
  {
    type: "localization",
    alias: "usync.history.localisation.zhtw",
    name: "uSync History (Chinese (Traditional))",
    js: () => import("./zh-tw.js"),
    meta: {
      culture: "zh-tw",
    },
  },
];

export const manifests = [localization, ...translations];
