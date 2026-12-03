// 循环依赖规避：navBarConfig 等配置消费 i18n，本模块只允许从具体文件导入 siteConfig 与 i18nConfig，
// 禁止走 @/config barrel（见 src/config/README.md）
import { i18nConfig } from "../config/i18nConfig.ts";
import { siteConfig } from "../config/siteConfig.ts";
import {
	getActiveTranslation,
	getFallbackTranslation,
} from "./active-locale.ts";
import I18nKey from "./i18nKey.ts";

export type Translation = {
	[K in I18nKey]: string;
};

/** 允许缺键的词典（Conlang 占位、运行时回退用）。 */
export type PartialTranslation = Partial<Record<I18nKey, string>>;

/**
 * 运行时语言切换的“隐形标记”协议。
 *
 * 构建期 `i18n()` 把当前文本对应的 key 序号用不可见字符编码进输出：
 *   MARK + 7 位三进制(由 ZWNJ/ZWJ/ZWNBSP 表示) + MARK + 文本 + MARK
 * 浏览器端按序号查所选语言的词典并原地替换。这样不必改动数百处 i18n() 调用，
 * 也不需要把原文与译文做有歧义的反向匹配。
 */
const MARK = String.fromCharCode(0x2060); // WORD JOINER
const DIGITS = [
	String.fromCharCode(0x200c), // ZWNJ
	String.fromCharCode(0x200d), // ZWJ
	String.fromCharCode(0xfeff), // ZWNBSP
];
const INDEX_WIDTH = 7; // 3^7 = 2187 个键
const INDEX_LIMIT = 3 ** INDEX_WIDTH;
const MARK_PATTERN = new RegExp(
	`${MARK}([${DIGITS.join("")}]{${INDEX_WIDTH}})${MARK}(.*?)${MARK}`,
	"gs",
);

const KEYS = Object.values(I18nKey) as I18nKey[];
const KEY_INDEX = new Map<string, number>();
KEYS.forEach((key, index) => {
	KEY_INDEX.set(key, index);
});

function encodeIndex(index: number): string {
	let remaining = index;
	let encoded = "";
	for (let i = 0; i < INDEX_WIDTH; i++) {
		encoded += DIGITS[remaining % 3];
		remaining = Math.floor(remaining / 3);
	}
	return encoded;
}

function decodeIndex(encoded: string): number {
	let index = 0;
	for (let i = encoded.length - 1; i >= 0; i--) {
		const digit = DIGITS.indexOf(encoded[i]);
		if (digit < 0) return -1;
		index = index * 3 + digit;
	}
	return index;
}

/** 按序号取回 key（供客户端词典查询）。 */
export function i18nKeyAt(index: number): I18nKey | undefined {
	return KEYS[index];
}

export function i18n(key: I18nKey): string {
	const lang = (siteConfig.lang || "en").toLowerCase();

	// 1. 查找用户自定义 i18n 覆盖域（支持原大小写及小写匹配，如 zh_CN / zh_cn）
	if (i18nConfig && typeof i18nConfig === "object") {
		const langOverrides =
			i18nConfig[lang] ??
			Object.entries(i18nConfig).find(([k]) => k.toLowerCase() === lang)?.[1];

		if (langOverrides && typeof langOverrides === "object") {
			const customVal = langOverrides[key];
			if (typeof customVal === "string") {
				return mark(key, customVal);
			}
		}
	}

	// 2. 回退到内置词典（构建时只打包站点语言那一份，见 active-locale.ts）
	return mark(key, getActiveTranslation()[key] ?? getFallbackTranslation(key));
}

function mark(key: I18nKey, text: string): string {
	const index = KEY_INDEX.get(key);
	if (index === undefined || index >= INDEX_LIMIT || text === "") return text;
	return `${MARK}${encodeIndex(index)}${MARK}${text}${MARK}`;
}

function escapeRegExp(value: string): string {
	return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * 用 build 语言模板去匹配已经替换过占位符的文本，取回 `{name}` 的实际值。
 * 例：模板 `{days} 天前` + 文本 `2077 天前` → `{ days: "2077" }`。
 */
function extractPlaceholders(
	template: string,
	concrete: string,
): Record<string, string> | null {
	if (!template.includes("{")) return null;
	const parts = template.split(/(\{\w+\})/);
	const names: string[] = [];
	let pattern = "^";
	for (const part of parts) {
		const match = part.match(/^\{(\w+)\}$/);
		if (match) {
			names.push(match[1]);
			pattern += "(.+?)";
		} else {
			pattern += escapeRegExp(part);
		}
	}
	pattern += "$";
	const matched = new RegExp(pattern, "s").exec(concrete);
	if (!matched) return null;
	const values: Record<string, string> = {};
	names.forEach((name, index) => {
		values[name] = matched[index + 1];
	});
	return values;
}

function fillPlaceholders(
	template: string,
	values: Record<string, string>,
): string {
	return template.replace(/\{(\w+)\}/g, (whole, name: string) =>
		values[name] === undefined ? whole : values[name],
	);
}

/**
 * 把带标记的文本替换为 `translation` 中对应 key 的文案。
 *
 * - `fallback`：缺键词典（Conlang 占位阶段）回退到英文；
 * - `sources`：所有可用语言的词典，用于从“已替换占位符的文本”里反推 `{name}` 的值
 *   （分页、站点统计、系列等组件会先做 `{page}` / `{days}` 替换）。
 *
 * 任何情况下都不会把带占位符的模板直接渲染出来：取不到值时保留原文。
 */
export function translateMarkedText(
	value: string,
	translation: PartialTranslation,
	fallback?: PartialTranslation,
	sources: PartialTranslation[] = [],
): string {
	if (!value.includes(MARK)) return value;
	return value.replace(
		MARK_PATTERN,
		(matched: string, encoded: string, concrete: string) => {
			const key = KEYS[decodeIndex(encoded)];
			if (!key) return matched;
			// 空字符串视作“待补全”，回退英文，避免 Ihatov 模式下出现空白文案
			const target = translation[key] || fallback?.[key];
			if (!target || target === concrete) return matched;

			let resolved = target;
			if (target.includes("{")) {
				let values: Record<string, string> | null = null;
				for (const source of sources) {
					const template = source[key];
					if (!template) continue;
					values = extractPlaceholders(template, concrete);
					if (values) break;
				}
				if (!values) return matched;
				resolved = fillPlaceholders(target, values);
			}

			return `${MARK}${encoded}${MARK}${resolved}${MARK}`;
		},
	);
}
