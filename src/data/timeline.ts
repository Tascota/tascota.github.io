/**
 * 时间线页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/timelineConfig.ts 控制。
 */
import type { TimelineItem } from "@/types/timelineConfig";

export const timelineData: TimelineItem[] = [
	{
		title: "新版博客 Cotaspace",
		date: "2026.12.02",
		category: "project",
		subtitle: "2026.12 - ",
		description:
			"将 Cotaspace 迁移至后继的 Shirone，并通过 vibe coding 进行了更多自定义改造。",
		highlights: [],
		tags: ["Astro", "Shirone"],
		icon: "material-symbols:code",
		featured: false,
	},
	{
		title: "新版博客 Cotaspace",
		date: "2026.07.10",
		category: "project",
		subtitle: "2026.07 – 2026.11",
		description:
			"使用 Astro 重新构建的博客，使用了 Mizuki 模板。虽然看起来比较预制，而且实际上也是预制的。",
		highlights: [
			"成功部署了 Astro 与 Mizuki 模板",
			"迁移了所有内容",
			"实现了旧版博客的同时存档",
		],
		tags: ["Astro", "Mizuki"],
		icon: "material-symbols:code",
		featured: true,
	},
	{
		title: "旧版博客 Tascota Gateway",
		date: "2024.08.08",
		category: "project",
		subtitle: "2024.08 – 2026.07",
		description:
			"使用现学的简单 HTML、CSS 和 JavaScript 手搓的博客。由于技术力有限，甚至有种千禧年风格。",
		highlights: [
			"装载了自己的碎碎念",
			"有一个 AI 协助构建的随机名言生成器",
			"借助 mdBook 构建了部分文字内容",
		],
		tags: ["HTML", "CSS"],
		icon: "material-symbols:code",
		featured: true,
	},
];
