<script lang="ts">
import IconButton from "@components/atoms/action/IconButton.svelte";
import Switch from "@components/atoms/selection/Switch.svelte";
import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import Icon from "@iconify/svelte";
import { onMount } from "svelte";
import {
	RUNTIME_LANGUAGES,
	type RuntimeLanguage,
} from "../../i18n/runtime-locales";
import { getCurrentLanguage, setLanguage } from "../../scripts/i18n-client";

let open = $state(false);
let current = $state<RuntimeLanguage>("zh_CN");
let container = $state<HTMLDivElement>();
let translateQuote = $state(false);
let autoRotate = $state(true);
let mounted = $state(false);
let lastDispatched: boolean | null = null;
let lastDispatchedAutoRotate: boolean | null = null;

const TRANSLATE_KEY = "quoteTranslate";
const AUTO_ROTATE_KEY = "quoteAutoRotate";

$effect(() => {
	const enabled = translateQuote;
	if (!mounted) return;
	if (lastDispatched === enabled) return;
	lastDispatched = enabled;
	try {
		localStorage.setItem(TRANSLATE_KEY, enabled ? "1" : "0");
	} catch {
		// 忽略存储失败
	}
	document.dispatchEvent(
		new CustomEvent("quote-translation-change", { detail: enabled }),
	);
});

$effect(() => {
	const enabled = autoRotate;
	if (!mounted) return;
	if (lastDispatchedAutoRotate === enabled) return;
	lastDispatchedAutoRotate = enabled;
	try {
		localStorage.setItem(AUTO_ROTATE_KEY, enabled ? "1" : "0");
	} catch {
		// 忽略存储失败
	}
	document.dispatchEvent(
		new CustomEvent("quote-auto-rotate-change", { detail: enabled }),
	);
});

function choose(language: RuntimeLanguage) {
	setLanguage(language);
	current = language;
	open = false;
}

onMount(() => {
	current = getCurrentLanguage();
	try {
		translateQuote = localStorage.getItem(TRANSLATE_KEY) === "1";
		autoRotate = localStorage.getItem(AUTO_ROTATE_KEY) !== "0";
	} catch {
		translateQuote = false;
		autoRotate = true;
	}
	mounted = true;

	const handleClickOutside = (event: MouseEvent) => {
		if (!open) return;
		const target = event.target;
		if (!(target instanceof Node) || container?.contains(target)) return;
		open = false;
	};
	const handleKeydown = (event: KeyboardEvent) => {
		if (event.key === "Escape") open = false;
	};

	document.addEventListener("click", handleClickOutside);
	document.addEventListener("keydown", handleKeydown);
	return () => {
		document.removeEventListener("click", handleClickOutside);
		document.removeEventListener("keydown", handleKeydown);
	};
});
</script>

<div class="relative shrink-0" bind:this={container}>
	<IconButton
		label="Language"
		ariaHaspopup="listbox"
		ariaExpanded={open}
		onclick={() => (open = !open)}
	>
		<Icon icon="material-symbols:translate" class="text-[1.25rem]" />
	</IconButton>

	{#if open}
		<div
			class="absolute right-0 top-full z-50 mt-2 w-64 rounded-[var(--shape-corner-m)] bg-[var(--surface-container)] p-1 text-[var(--mc-on-surface)] shadow-[var(--m3e-elevation-2)]"
		>
			<div role="listbox" aria-label="Language">
			{#each RUNTIME_LANGUAGES as language (language.code)}
				<button
					type="button"
					role="option"
					aria-selected={current === language.code}
					class="m3-state-layer relative flex w-full items-center justify-between gap-3 rounded-[var(--shape-corner-s)] px-3 py-2 text-left text-sm text-[var(--mc-on-surface)]"
					onclick={() => choose(language.code)}
				>
					<span>{language.label}</span>
					{#if current === language.code}
						<Icon
							icon="material-symbols:check"
							class="text-[1rem] text-[var(--mc-primary)]"
						/>
					{/if}
				</button>
			{/each}
			</div>
			<div class="mx-2 my-1 h-px bg-[var(--outline-variant)]" role="separator"></div>
			<div class="flex items-center justify-between gap-3 rounded-[var(--shape-corner-s)] px-3 py-2">
				<span class="text-sm text-[var(--mc-on-surface)]">
					{i18n(I18nKey.quoteAutoRotate)}
				</span>
				<Switch bind:checked={autoRotate} label={i18n(I18nKey.quoteAutoRotate)} />
			</div>
			<div class="flex items-center justify-between gap-3 rounded-[var(--shape-corner-s)] px-3 py-2">
				<span class="text-sm text-[var(--mc-on-surface)]">
					{i18n(I18nKey.quoteTranslate)}
				</span>
				<Switch bind:checked={translateQuote} label={i18n(I18nKey.quoteTranslate)} />
			</div>
		</div>
	{/if}
</div>
