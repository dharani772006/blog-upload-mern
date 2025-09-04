import { useState, useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import { t } from "../utils/translate";
import { toast } from "react-toastify";

const BlogEditor = () => {
  const { lang } = useContext(LanguageContext);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = async () => {
    if (!title) return toast.error(t("editor.titleRequired", lang));
    if (!content) return toast.error(t("editor.contentRequired", lang));

    try {
      // Replace with actual POST logic
      // await axios.post("/api/blog", { title, content });
      toast.success(t("editor.postSuccess", lang));
    } catch (err) {
      toast.error(t("editor.postError", lang));
    }
  };

  return (
    <form>
      <label>{t("editor.titleLabel", lang)}</label>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />

      <label>{t("editor.contentLabel", lang)}</label>
      <textarea value={content} onChange={(e) => setContent(e.target.value)} />

      <button type="button" onClick={handleSubmit}>
        {t("editor.submitButton", lang)}
      </button>
    </form>
  );
};

export default BlogEditor;