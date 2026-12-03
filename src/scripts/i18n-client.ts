/**
 * 运行时语言切换：扫描带翻译标记的文本与属性，按当前语言原地替换。
 *
 * 首次加载、Swup 换页、组件水合与动态插入内容时都会重新扫描。
 * 语言选择存 `localStorage.siteLang`；未选择时跟随站点语言。
 */
import { translateMarkedText } from "../i18n/translation";
import {
	RUNTIME_LANGUAGES,
	type RuntimeLanguage,
	normalizeRuntimeLanguage,
	runtimeLocales,
} from "../i18n/runtime-locales";

const STORAGE_KEY = "siteLang";
const ALL_LOCALES = Object.values(runtimeLocales);
const SKIPPED_TAGS = new Set(["SCRIPT", "STYLE"]);
const CHANGE_EVENT = "site-language-change";

let current: RuntimeLanguage = RUNTIME_LANGUAGES[0].code;

function readStoredLanguage(): RuntimeLanguage | null {
	try {
		return normalizeRuntimeLanguage(localStorage.getItem(STORAGE_KEY));
	} catch {
		return null;
	}
}

function writeStoredLanguage(language: RuntimeLanguage): void {
	try {
		localStorage.setItem(STORAGE_KEY, language);
	} catch {
		// localStorage 不可用时只在当前页面生效
	}
}

export function getCurrentLanguage(): RuntimeLanguage {
	return current;
}

function translateTextNode(node: Text): void {
	const next = translateMarkedText(
		node.data,
		runtimeLocales[current],
		runtimeLocales.en,
		ALL_LOCALES,
	);
	if (next !== node.data) node.data = next;
}

function translateAttributes(element: Element): void {
	for (const attribute of Array.from(element.attributes)) {
		const next = translateMarkedText(
			attribute.value,
			runtimeLocales[current],
			runtimeLocales.en,
			ALL_LOCALES,
		);
		if (next !== attribute.value) element.setAttribute(attribute.name, next);
	}
}

/** 扫描并替换子树中的标记文本。 */
export function applyLanguage(root: ParentNode = document): void {
	if (root instanceof Element) {
		if (SKIPPED_TAGS.has(root.tagName)) return;
		translateAttributes(root);
	}

	const walker = document.createTreeWalker(root as Node, NodeFilter.SHOW_TEXT, {
		acceptNode(node: Node): number {
			const parent = (node as Text).parentElement;
			return parent && SKIPPED_TAGS.has(parent.tagName)
				? NodeFilter.FILTER_REJECT
				: NodeFilter.FILTER_ACCEPT;
		},
	});
	let node = walker.nextNode();
	while (node) {
		translateTextNode(node as Text);
		node = walker.nextNode();
	}

	for (const element of root.querySelectorAll("*")) {
		if (!SKIPPED_TAGS.has(element.tagName)) translateAttributes(element);
	}
}

function syncHtmlLang(): void {
	document.documentElement.lang = current.replace("_", "-");
}

/** 切换语言：持久化、同步 `<html lang>`、立即重扫当前页面。 */
export function setLanguage(language: RuntimeLanguage): void {
	current = language;
	writeStoredLanguage(language);
	syncHtmlLang();
	applyLanguage(document);
	document.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: language }));
}

let scheduled = false;
const pendingRoots: Node[] = [];

function flushAddedNodes(): void {
	scheduled = false;
	const roots = pendingRoots.splice(0);
	for (const root of roots) {
		if (!root.isConnected) continue;
		if (root.nodeType === Node.TEXT_NODE) {
			translateTextNode(root as Text);
		} else if (root.nodeType === Node.ELEMENT_NODE) {
			applyLanguage(root as Element);
		}
	}
}

function observeDynamicContent(): void {
	if (!document.body) return;
	const observer = new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type === "characterData") {
				pendingRoots.push(mutation.target);
				continue;
			}
			for (const node of mutation.addedNodes) pendingRoots.push(node);
		}
		if (scheduled || pendingRoots.length === 0) return;
		scheduled = true;
		requestAnimationFrame(flushAddedNodes);
	});
	observer.observe(document.body, {
		childList: true,
		characterData: true,
		subtree: true,
	});
}

function initialise(): void {
	current =
		readStoredLanguage() ??
		normalizeRuntimeLanguage(document.documentElement.lang) ??
		RUNTIME_LANGUAGES[0].code;
	syncHtmlLang();
	applyLanguage(document);
	observeDynamicContent();
}

export function initI18nClient(): void {
	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", initialise, { once: true });
	} else {
		initialise();
	}

	// Swup 只替换主内容容器，换页后整体重扫一次
	document.addEventListener("swup:page:view", () => applyLanguage(document));
	document.addEventListener("swup:content:replace", () =>
		applyLanguage(document),
	);
}
