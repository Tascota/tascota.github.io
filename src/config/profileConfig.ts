import type { ProfileConfig } from "@/types/config";
import { withUserConfig } from "../utils/config-overlay.ts";

/**
 * 博主资料：头像 / 名称 / 简介 / 社交链接（侧栏 Profile 卡片、页脚、RSS 作者等消费）。
 * 类型见 src/types/config.ts。
 */
export const profileConfig: ProfileConfig = withUserConfig("profile", {
	avatar: "assets/images/avatar.png", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
	name: "Tascota",
	bio: "The world is not beautiful, therefore it is.",
	links: [
		{
			name: "Bangumi",
			icon: "material-symbols:tv",
			url: "https://bgm.tv/user/tascota",
		},
		{
			name: "Bilibili",
			icon: "fa7-brands:bilibili",
			url: "https://space.bilibili.com/361417173",
		},
		{
			name: "Rednote",
			icon: "simple-icons:xiaohongshu",
			url: "https://www.xiaohongshu.com/user/profile/661e89fd000000000700580c",
		},
		{
			name: "Zhihu",
			icon: "simple-icons:zhihu",
			url: "https://www.zhihu.com/people/tascota-50",
		},
		{
			name: "X",
			icon: "fa7-brands:x-twitter",
			url: "https://twitter.com/tascota",
		},
	],
});
