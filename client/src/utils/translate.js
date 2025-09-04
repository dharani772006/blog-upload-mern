import langData from "../assets/lang.json";
export const t = (key, lang = "en") => {
  const keys = key.split(".");
  let value = langData;

  for (let k of keys) {
    value = value?.[k];
    if (!value) return key; // fallback
  }

  return value[lang] || key;
};