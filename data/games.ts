/**
 * 游戏展示页数据源
 * 行为与分类规则由 config/games.yaml 控制
 */

export type GameStatus = "playing" | "completed" | "backlog" | "wishlist";

export interface GameItem {
	enable?: boolean;
	id: string;
	name: string;
	developer: string;
	category: string;
	status: GameStatus;
	/** 横屏封面（建议 16:9 或更宽）：
	 *  - 省略时回退渲染 icon 图标卡片；
	 *  - 支持内容仓 assets/ 相对路径（参与构建期压缩转码）、
	 *    /public 绝对路径与远程 URL 三种写法。 */
	cover?: string;
	icon?: string;
	rating?: number;
	hours?: number;
	platform?: string;
	year?: string;
	tags?: string[];
	description: string;
	link?: string;
	featured?: boolean;
}

export const gamesData: GameItem[] = [
	{
		id: "azure-reflections",
		name: "Azure Reflections",
		developer: "Phoenixx",
		category: "action",
		cover: "https://i.postimg.cc/TPMW3j1W/q-Gp-Zb-TRBUMa-TKk83Jl-Ri-Pu-QL-png.jpg",
		status: "playing",
		icon: "material-symbols:swords-outline-rounded",
		rating: 4.5,
		hours: 26,
		platform: "Switch",
		year: "2018",
		tags: ["Danmaku", "Side Scrolling", "Touhou", "Fan Game(Touhou)", "Supernatural"],
		description:
			"Horizontal Danmaku action game based on the Touhou Project by Team Shanghai Alice.",
		link: "https://www.nintendo.com/us/store/products/azure-reflections-switch/",
		featured: true,
	},
	{
		id: "spell-bubble",
		name: "Touhou Spell Bubble",
		developer: "Taito",
		category: "music",
		cover: "https://i.postimg.cc/LXndQWKc/85e16f8ff65682d68159e13a676af468464cd41fa5da732f30882753c378601f.jpg",
		status: "playing",
		icon: "material-symbols:music-note-2-rounded",
		rating: 5,
		hours: 45,
		platform: "Switch",
		year: "2020",
		tags: ["Puzzle", "Rhythm", "Music", "Touhou", "Fan Game(Touhou)"],
		description:
			"A competitive rhythm based action puzzle game developed and published by Taito. It is an officially licensed fan game of The Touhou Project where its gameplay is similar to the likes of Puzzle Bobble, another game Taito created. ",
		link: "https://www.taito.co.jp/en/touhouSB",
	},
	{
		id: "minecraft",
		name: "Minecraft",
		developer: "Mojang Studios",
		category: "sandbox",
		status: "playing",
		icon: "material-symbols:widgets-rounded",
		rating: 5,
		hours: 420,
		platform: "PC",
		year: "2011",
		tags: ["Sandbox", "Survival", "Building"],
		description:
			"方块世界沙盒游戏。挖掘、合成、建造，在程序生成的世界里生存闯荡——独自一人，或与朋友一起。",
		link: "https://www.minecraft.net/",
	},
];
