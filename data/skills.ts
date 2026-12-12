/**
 * 技能图谱数据源
 * 用于 /skills/ 页面展示
 */

export type SkillLevel = "beginner" | "intermediate" | "advanced" | "expert";

export interface SkillItem {
	enable?: boolean;
	name: string;
	description?: string;
	icon?: string;
	category: string;
	level: SkillLevel;
}

export const skillsData: SkillItem[] = [
	{
		name: "HTML",
		description: "Used to create static webpages, usually paired with CSS.",
		icon: "simple-icons:html5",
		category: "frontend",
		level: "intermediate",
	},
	{
		name: "CSS",
		description: "Used to create stylesheets for static HTML webpages.",
		icon: "simple-icons:css",
		category: "frontend",
		level: "intermediate",
	},
	{
		name: "Javascript",
		description: "For adding extra functions to my static and dynamic websites.",
		icon: "simple-icons:svelte",
		category: "frontend",
		level: "beginner",
	},
	{
		name: "PHP",
		description: "Mainly used for making my websites easier to manage without too much redundency. Also used for scripts that PHP can do better.",
		icon: "simple-icons:php",
		category: "backend",
		level: "beginner",
	},
];
