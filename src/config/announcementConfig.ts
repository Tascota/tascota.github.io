import type { AnnouncementConfig } from "@/types/announcementConfig";
import { withUserConfig } from "../utils/config-overlay.ts";

/**
 * 公告栏配置
 * 组件显示由 sidebarConfig 统一控制
 */
export const announcementConfig: AnnouncementConfig = withUserConfig(
	"announcement",
	{
		title: "v3.0.1 - 2026-12-03", // 公告标题，填空使用 i18n 字符串 Key.announcement
		content: "增加了两篇文章。对博客部分细节进行了调整，具体参见 Versions。", // 公告内容
		closable: false, // 允许用户关闭公告
		link: {
			enable: true, // 启用链接
			text: "Legacy", // 链接文本
			url: "/legacy/index.html", // 链接 URL
			external: true, // 外部链接
		},
	},
);
