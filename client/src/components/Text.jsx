// client/src/components/Text.jsx
import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import { t } from "../utils/translate";

const Text = ({ k }) => {
  const { lang } = useContext(LanguageContext);
  return <>{t(k, lang)}</>;
};

export default Text;