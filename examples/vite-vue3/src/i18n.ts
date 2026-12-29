import { createI18n } from "vue-i18n";

const locales = import.meta.glob<Record<string, string>>("./locale/*.js", {
    eager: true,
    import: "default",
});

export default createI18n({
    legacy: false,
    locale: localStorage.getItem("locale") || "en",
    messages: {
        en: locales["./locale/en.js"],
        zh: locales["./locale/zh.js"],
    },
});
