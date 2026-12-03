/**
 * Every site locale, by name.
 *
 * 本仓库只维护四种站点语言（`en` / `ja` / `zh_CN` / `zh_TW`）；伊哈托布语是
 * 运行时附加语言，不在 `siteConfig.lang` 的可选范围里，也不参与构建期词典选择。
 *
 * Importing this module pulls in all dictionaries (about 60 KB of client
 * JavaScript), so nothing on the path to `i18n()` may import it directly:
 * that path goes through `active-locale.ts`, which a production build narrows
 * to the one configured language.
 */
import { en } from "./languages/en.ts";
import { ja } from "./languages/ja.ts";
import { zh_CN } from "./languages/zh_CN.ts";
import { zh_TW } from "./languages/zh_TW.ts";
import { type LocaleName, resolveLocaleName } from "./locale-aliases.ts";
import type { Translation } from "./translation.ts";

const locales: Record<LocaleName, Translation> = {
	en,
	ja,
	zh_CN,
	zh_TW,
};

export function getTranslation(lang: string): Translation {
	return locales[resolveLocaleName(lang)];
}
