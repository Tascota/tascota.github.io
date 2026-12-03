<script lang="ts">
import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import { onMount } from "svelte";
import type { Quote, QuoteTranslation } from "../../data/quotes";
import type { RuntimeLanguage } from "../../i18n/runtime-locales";
import { getCurrentLanguage } from "../../scripts/i18n-client";

let {
	quotes,
	speed = 45,
	translateByDefault = false,
	rotateInterval = 12000,
}: {
	quotes: Quote[];
	speed?: number;
	translateByDefault?: boolean;
	rotateInterval?: number;
} = $props();

const STORAGE_KEY = "quoteTranslate";
const TRANSLATION_EVENT = "quote-translation-change";
const AUTO_ROTATE_KEY = "quoteAutoRotate";
const AUTO_ROTATE_EVENT = "quote-auto-rotate-change";

interface QuoteView {
	text: string;
	author: string;
	origin: string;
	italic: boolean;
	lang: string;
	dash: string;
}

const firstQuote = quotes[0] ?? null;

/** excerptItalic 只对西文生效；中文、日文不使用斜体。 */
function isWesternLanguage(language: string): boolean {
	return !/^(zh|ja)/i.test(language);
}

let current = $state<Quote | null>(firstQuote);
let typed = $state(firstQuote ? sourceView(firstQuote).text : "");
let complete = $state(true);
let translate = $state(translateByDefault);
let uiLang = $state<RuntimeLanguage>("zh_CN");
let ready = $state(false);
let timer: number | null = null;
let rotateTimer: number | null = null;
let autoRotate = $state(true);
let reducedMotion = false;

function sourceView(quote: Quote): QuoteView {
	let origin = "";
	if (quote.mode === "quoteTitleOnly") {
		origin = quote.origin;
	} else if (quote.lang === "ja-JP") {
		origin =
			quote.mode === "excerpt"
				? `（${quote.origin}より）`
				: `（${quote.origin}）`;
	} else {
		origin = `, ${quote.origin}`;
	}
	return {
		text: quote.text,
		author: quote.author ?? "",
		origin,
		italic: isWesternLanguage(quote.lang),
		lang: quote.lang,
		dash: isWesternLanguage(quote.lang) ? "— " : "——",
	};
}

function translatedView(
	quote: Quote,
	translation: QuoteTranslation,
	target: RuntimeLanguage,
): QuoteView {
	const isJapanese = target === "ja";
	const isChinese = target === "zh_CN" || target === "zh_TW";
	let origin = "";
	if (quote.mode === "quoteTitleOnly") {
		origin = translation.origin;
	} else if (isJapanese) {
		origin =
			quote.mode === "excerpt"
				? `（${translation.origin}より）`
				: `（${translation.origin}）`;
	} else if (isChinese) {
		origin =
			quote.mode === "excerpt" || quote.mode === "excerptItalic"
				? `，${translation.origin}中`
				: `，${translation.origin}`;
	} else {
		origin = `, ${translation.origin}`;
	}
	return {
		text: `“${translation.text}”`,
		author: translation.author ?? "",
		origin,
		italic: isWesternLanguage(target),
		lang: target,
		dash: isWesternLanguage(target) ? "— " : "——",
	};
}

function translationFor(
	quote: Quote,
	language: RuntimeLanguage,
): QuoteTranslation | undefined {
	return quote.translations[language];
}

function computeView(): QuoteView | null {
	const quote = current;
	if (!quote) return null;
	const translation = translate ? translationFor(quote, uiLang) : undefined;
	return translation
		? translatedView(quote, translation, uiLang)
		: sourceView(quote);
}

const view = $derived.by(() => computeView());

function clearTimer(): void {
	if (timer !== null) {
		window.clearTimeout(timer);
		timer = null;
	}
}

function segments(value: string): string[] {
	if (typeof Intl.Segmenter === "function") {
		const segmenter = new Intl.Segmenter(undefined, {
			granularity: "grapheme",
		});
		return [...segmenter.segment(value)].map(({ segment }) => segment);
	}
	return Array.from(value);
}

function typeText(text: string): void {
	clearTimer();
	complete = false;
	if (reducedMotion || !text) {
		typed = text;
		complete = true;
		return;
	}
	const parts = segments(text);
	let index = 0;
	typed = "";
	const step = () => {
		if (index >= parts.length) {
			typed = text;
			complete = true;
			return;
		}
		index += 1;
		typed = parts.slice(0, index).join("");
		timer = window.setTimeout(step, Math.max(speed, 1));
	};
	step();
}

function showCurrentInstant(): void {
	const next = computeView();
	clearTimer();
	typed = next?.text ?? "";
	complete = true;
}

function clearRotation(): void {
	if (rotateTimer !== null) {
		window.clearTimeout(rotateTimer);
		rotateTimer = null;
	}
}

function scheduleRotation(): void {
	clearRotation();
	if (!autoRotate || quotes.length < 2) return;
	rotateTimer = window.setTimeout(() => {
		rotateTimer = null;
		shuffle();
	}, Math.max(rotateInterval, 1000));
}

function randomQuote(exclude: Quote | null): Quote | null {
	if (quotes.length === 0) return null;
	if (quotes.length === 1) return quotes[0];
	let next = exclude;
	while (next === exclude) {
		next = quotes[Math.floor(Math.random() * quotes.length)] ?? null;
	}
	return next;
}

function shuffle(): void {
	const next = randomQuote(current);
	if (!next) return;
	current = next;
	const nextView = computeView();
	typeText(nextView?.text ?? "");
	scheduleRotation();
}

function handleClick(event: MouseEvent): void {
	const selection = window.getSelection();
	if (selection && !selection.isCollapsed) return;
	event.preventDefault();
	shuffle();
}

function handleKeydown(event: KeyboardEvent): void {
	if (event.key !== "Enter" && event.key !== " ") return;
	event.preventDefault();
	shuffle();
}

onMount(() => {
	reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	try {
		const stored = localStorage.getItem(STORAGE_KEY);
		translate = stored === null ? translateByDefault : stored === "1";
		const storedAutoRotate = localStorage.getItem(AUTO_ROTATE_KEY);
		autoRotate = storedAutoRotate === null ? true : storedAutoRotate === "1";
	} catch {
		translate = translateByDefault;
		autoRotate = true;
	}
	uiLang = getCurrentLanguage();

	current = randomQuote(current);
	const initialView = computeView();
	ready = true;
	typeText(initialView?.text ?? "");
	scheduleRotation();

	const handleLanguageChange = (event: Event) => {
		const detail = (event as CustomEvent<RuntimeLanguage>).detail;
		if (!detail || detail === uiLang) return;
		uiLang = detail;
		if (translate) showCurrentInstant();
	};
	const handleTranslationChange = (event: Event) => {
		const enabled = Boolean((event as CustomEvent<boolean>).detail);
		if (enabled === translate) return;
		translate = enabled;
		showCurrentInstant();
	};
	const handleAutoRotateChange = (event: Event) => {
		const enabled = Boolean((event as CustomEvent<boolean>).detail);
		if (enabled === autoRotate) return;
		autoRotate = enabled;
		if (enabled) scheduleRotation();
		else clearRotation();
	};

	document.addEventListener("site-language-change", handleLanguageChange);
	document.addEventListener(TRANSLATION_EVENT, handleTranslationChange);
	document.addEventListener(AUTO_ROTATE_EVENT, handleAutoRotateChange);
	return () => {
		clearTimer();
		clearRotation();
		document.removeEventListener("site-language-change", handleLanguageChange);
		document.removeEventListener(TRANSLATION_EVENT, handleTranslationChange);
		document.removeEventListener(AUTO_ROTATE_EVENT, handleAutoRotateChange);
	};
});
</script>

<blockquote
	class="home-quote"
	class:is-ready={ready}
	data-home-quote
	role="button"
	tabindex="0"
	aria-label={i18n(I18nKey.quoteShuffle)}
	onclick={handleClick}
	onkeydown={handleKeydown}
>
	<p class="home-quote__text" lang={view?.lang}>
		{typed}{#if !complete}<span class="home-quote__caret" aria-hidden="true"></span>{/if}
	</p>
	<footer
		class="home-quote__cite"
		class:is-visible={complete && view}
		lang={view?.lang}
	>
		<span class="home-quote__dash" aria-hidden="true">{view?.dash ?? "——"}</span>{#if view?.author}<span class="home-quote__author">{view.author}</span>{/if}<span class="home-quote__origin" class:is-italic={view?.italic}>{view?.origin}</span>
	</footer>
</blockquote>

<style>
	.home-quote {
		max-width: 46rem;
		margin: 0.35rem auto 0;
		padding: 0;
		text-align: center;
		color: inherit;
		cursor: pointer;
		pointer-events: auto;
		position: relative;
		z-index: 3;
		opacity: 0;
		transition: opacity 220ms ease;
	}

	.home-quote.is-ready {
		opacity: 1;
	}

	.home-quote__text {
		margin: 0;
		font-size: clamp(1.05rem, 2.1vw, 1.4rem);
		line-height: 1.75;
		font-weight: 500;
		text-wrap: balance;
		text-shadow: 0 1px 14px rgb(0 0 0 / 0.35);
	}

	.home-quote__caret {
		display: inline-block;
		width: 0.09em;
		height: 1em;
		margin-left: 0.08em;
		vertical-align: -0.12em;
		background: currentColor;
		animation: home-quote-caret 1s steps(1) infinite;
	}

	.home-quote__cite {
		margin-top: 0.55rem;
		font-size: clamp(0.8rem, 1vw, 0.95rem);
		color: color-mix(in oklab, currentColor 82%, transparent);
		opacity: 0;
		transform: translateY(0.25rem);
		transition:
			opacity 360ms ease,
			transform 360ms ease;
	}

	.home-quote__cite.is-visible {
		opacity: 1;
		transform: none;
	}

	.home-quote__origin.is-italic {
		font-style: italic;
	}

	.home-quote:focus-visible {
		outline: 2px solid color-mix(in oklab, currentColor 70%, transparent);
		outline-offset: 6px;
		border-radius: var(--shape-corner-s, 8px);
	}

	@keyframes home-quote-caret {
		0%,
		49% {
			opacity: 1;
		}
		50%,
		100% {
			opacity: 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.home-quote__cite {
			transition: none;
		}
		.home-quote__caret {
			animation: none;
		}
	}

	@media (max-width: 1023.98px) {
		.home-quote__text {
			font-size: 1.125rem;
		}
	}
</style>
