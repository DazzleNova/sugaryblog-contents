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
		icon: "material-symbols:kid-star-rounded",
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
		key: "favs",
		name: "Favorite Websites",
		icon: "material-symbols:favorite-rounded",
		blurb: "Some of my favorite places I frequent.",
		entries: [
			{
				label: "Fav Site",
				href: "https://lite.duckduckgo.com",
				note: "My favorite website!",
				icon: "material-symbols:favorite-rounded",
			},
			{
				label: "Fav Site",
				href: "https://duckduckgo.com",
				note: "My other favorite website!",
				icon: "material-symbols:favorite-rounded",
			},
		],
	},
	{
		key: "dev",
		name: "Coding Stuff",
		icon: "material-symbols:code-rounded",
		blurb: "Websites that I go on for dev related things.",
		entries: [
			{
				label: "GitHub",
				href: "https://github.com",
				note: "The website for many repositories for free and open source software.",
				icon: "simple-icons:refinedgithub",
			},
			{
				label: "Astro",
				href: "https://astro.build",
				note: "The framework this website is built from.",
				icon: "simple-icons:astro",
			},
		],
	},
];
