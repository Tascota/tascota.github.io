export type ThemeMode = "light" | "dark" | "auto";

export const LIGHT_MODE = "light",
	DARK_MODE = "dark",
	AUTO_MODE = "auto";
export const DEFAULT_THEME: ThemeMode = AUTO_MODE;
export const THEME_CHANGE_EVENT: string = "shirone:theme-change";

export const WALLPAPER_MODE_KEY = "wallpaper-mode";
export const WALLPAPER_MODE_CHANGE_EVENT = "wallpaper-mode:change";
export const WALLPAPER_MODE_OPTIONS = ["none", "banner"] as const;

// 配色方案：shirone = 主题原版 HCT 动态配色，mizuki = 旧站 Mizuki 的公式配色
export const PALETTE_KEY = "color-palette";
export const PALETTE_OPTIONS = ["shirone", "mizuki"] as const;

export const TEXTURE_PRESET_KEY = "texture-preset";
export const TEXTURE_OPACITY_KEY = "texture-opacity";
export const TEXTURE_CHANGE_EVENT = "texture:change";
export const TEXTURE_PRESETS = [
	"none",
	"starlight",
	"cyber-dots",
	"topography",
	"geometric",
	"sakura",
] as const;

// Banner height unit: vh
export const BANNER_HEIGHT = 35;
export const BANNER_HEIGHT_EXTEND = 30;
export const BANNER_HEIGHT_HOME: number = BANNER_HEIGHT + BANNER_HEIGHT_EXTEND;

// The height the main panel overlaps the banner, unit: rem
// Keep a small overlap so the content frame meets the wave edge naturally.
export const MAIN_PANEL_OVERLAPS_BANNER_HEIGHT = 1;

// Page width: rem. Single sidebar uses PAGE_WIDTH; dual-column
// arrangement widens the frame one tier (resolved in responsive-utils).
//
// 迁移调优（Cotaspace）：原值 85 / 96 在 1440 级视口下会吃掉整个宽度
// （左右只剩 16px 内边距），阅读列被拉到 800–900px，长文行宽偏大且整体
// 显得拥挤。这里把页框收窄一档，让阅读列稳定落在 720px 上下——与旧站
// Mizuki 的正文宽度接近，同时页框两侧留出呼吸空间。
export const PAGE_WIDTH = 66;
export const PAGE_WIDTH_DUAL = 84;

// Reading column cap: rem. Applied to the main content column so the article
// stream keeps a comfortable measure even when the sidebar is disabled or the
// viewport is extremely wide.
export const CONTENT_MAX_WIDTH = 45;
