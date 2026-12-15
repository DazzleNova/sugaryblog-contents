/**
 * 站点罗盘导航数据源
 * 用于 /compass/ 页面展示
 */

export interface CompassEntry {
	label: string;
	href: string;
	note?: string;
	icon?: string;
	image?: string;
}

export interface CompassShelf {
	key: string;
	name: string;
	icon?: string;
	blurb?: string;
	entries: CompassEntry[];
}

export const compassData: CompassShelf[] = [
	{
		key: "my-sites",
		name: "My Websites",
		icon: "material-symbols:code-rounded",
		blurb: "Here's all the websites I currently own and are active. This doesn't include smaller fansites that are already on my main site.",
		entries: [
			{
				label: "GleefullySweet",
				href: "https://gleefullysweet.heliohost.us/",
				note: "My main personal hub for everything I create. Here, I store my original writing, fanpages, my blog, and more!",
				icon: "material-symbols:kid-star-rounded",
			},
			{
				label: "Test Link",
				href: "https://lite.duckduckgo.com",
				note: "This is a test link",
				icon: "material-symbols:favorite-rounded",
			},
		],
	},
	{
		key: "test",
		name: "First Test Shelf",
		icon: "material-symbols:code-rounded",
		blurb: "This is a test.",
		entries: [
			{
				label: "GitHub",
				href: "https://github.com",
				note: "The website for many repositories for free and open source software.",
				icon: "fa6-brands:github-alt",
			},
			{
				label: "Astro",
				href: "https://astro.build",
				note: "The framework this website is built from.",
				icon: "meteor-icons:astro",
			},
		],
	},
];
