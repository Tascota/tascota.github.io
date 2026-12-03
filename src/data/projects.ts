/**
 * 项目页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/projectsConfig.ts 控制。
 */
import type { ProjectItem } from "@/types/projectsConfig";

export const projectsData: ProjectItem[] = [
	{
		key: "accent-it",
		title: "Accent It",
		summary:
			"一个用于变体字母输入的 Windows 桌面工具。",
		category: "desktop",
		phase: "building",
		technologies: ["C#"],
		icon: "material-symbols:keyboard",
		cover: "",
		coverAlt: "Accent It",
		featured: false,
		repository: "https://github.com/Tascota/Accent-It",
		year: "2026",
	}
];

/** 获取所有项目数据列表 */
export function getProjectsList(): ProjectItem[] {
	return projectsData;
}
