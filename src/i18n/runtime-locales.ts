/**
 * 运行时语言切换的词典集合。
 *
 * 只在客户端脚本与语言切换组件里导入；服务端仍走 `active-locale.ts`
 * （构建时只保留站点语言一份）。因此这份模块是“浏览器额外加载的 4 份词典”，
 * 不会影响未启用切换时的首屏体积——只要没有组件导入它。
 */
import { en } from "./languages/en.ts";
import { ja } from "./languages/ja.ts";
import { x_ihatov } from "./languages/x_ihatov.ts";
import { zh_CN } from "./languages/zh_CN.ts";
import { zh_TW } from "./languages/zh_TW.ts";
import type { PartialTranslation } from "./translation.ts";

export const RUNTIME_LANGUAGES = [
	{ code: "zh_CN", label: "简体中文" },
	{ code: "zh_TW", label: "繁體中文" },
	{ code: "en", label: "English" },
	{ code: "ja", label: "日本語" },
	{ code: "x_ihatov", label: "l'Ihatov" },
] as const;

export type RuntimeLanguage = (typeof RUNTIME_LANGUAGES)[number]["code"];

export const runtimeLocales: Record<RuntimeLanguage, PartialTranslation> = {
	zh_CN,
	zh_TW,
	en,
	ja,
	x_ihatov,
};

const ALIASES: Record<string, RuntimeLanguage> = {
	zh_cn: "zh_CN",
	zh_tw: "zh_TW",
	en: "en",
	en_us: "en",
	en_gb: "en",
	ja: "ja",
	ja_jp: "ja",
	x_ihatov: "x_ihatov",
};

/** 把 `zh-CN` / `zh_CN` / `en-US` 之类的值归一为运行时语言。 */
export function normalizeRuntimeLanguage(
	value: string | null | undefined,
): RuntimeLanguage | null {
	if (!value) return null;
	const key = value.trim().toLowerCase().replace(/-/g, "_");
	return ALIASES[key] ?? null;
}
