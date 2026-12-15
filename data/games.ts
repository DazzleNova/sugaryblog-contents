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
		developer: "Souvenier Circ.",
		category: "action",
		cover: "assets/images/qGpZbTRBUMaTKk83JlRiPuQL.png.jpg",
		status: "playing",
		icon: "material-symbols:swords-outline-rounded",
		rating: 4.5,
		hours: 26,
		platform: "Switch",
		year: "2018",
		tags: ["Danmaku", "Side Scrolling", "Touhou", "Fan Game(Touhou)", "Supernatural"],
		description:
			"Horizontal Danmaku action game based on the Touhou Project by Team Shanghai Alice. Originally released in 2012 as 舞華蒼魔鏡 ～ Uniting Barrage Action. This is the first Touhou game I played. First played it in 2020. ",
		link: "https://www.nintendo.com/us/store/products/azure-reflections-switch/",
		featured: true,
	},
	{
		id: "spell-bubble",
		name: "Touhou Spell Bubble",
		developer: "Taito",
		category: "music",
		cover: "assets/images/85e16f8ff65682d68159e13a676af468464cd41fa5da732f30882753c378601f.jpg",
		status: "playing",
		icon: "material-symbols:music-note-2-rounded",
		rating: 5,
		hours: 45,
		platform: "Switch",
		year: "2020",
		tags: ["Puzzle", "Rhythm", "Music", "Touhou", "Fan Game(Touhou)"],
		description:
			"A competitive rhythm based action puzzle game developed and published by Taito. It is an officially licensed fan game of The Touhou Project where its gameplay is similar to the likes of Puzzle Bobble, another game Taito created. One of my most favorite rhythm games. Played the story mode in one sitting. ",
		link: "https://www.taito.co.jp/en/touhouSB",
	},
	{
		id: "iavt-colorful",
		name: "IA/VT COLORFUL",
		developer: "Marvelous",
		category: "music",
		cover: "assets/images/zp-31275_IA-VT-Colorful_2015_02-24-15_003.jpg",
		status: "playing",
		icon: "material-symbols:music-note-2-rounded",
		rating: 4.8,
		hours: 30,
		platform: "PS VITA",
		year: "2015",
		tags: ["Rhythm", "Music", "VOCALOID"],
		description:
			"A colorful rhythm game on the PS VITA created by Marvelous that centers the VOCALOID character, IA. A great selection of music tracks that became new favorites to listen to. Personally, my favorite rhythm game besides Project DIVA(up to F2nd) and Touhou Spell Bubble. I also have the Crystal Box limited edition since its release that includes a lot of nice stuff.",
		link: "https://ia-vt.marv.jp/",
	},
	{
		id: "pmd-explorers-of-time",
		name: "Pokemon Mystery Dungeon: Explorers of Time",
		developer: "Chunsoft",
		category: "rpg",
		cover:"",
		status: "completed",
		icon: "material-symbols:shield-outline-rounded",
		rating: 5,
		hours: 190,
		platform: "Nintendo DS",
		year: "2007",
		tags: ["Pokemon", "Spin off", "Roguelike", "RPG"],
		description:
			"A roguelike spin off to the Pokemon franchise that was released in 2007 Japan, and 2008 in the US. I have really happy memories playing this one in middle school back in 2011. I loved the game so much, I made my own fanfic series based on it that I unfortunately never finished.",
		link: "https://www.pokemon.com/us/pokemon-video-games/pokemon-mystery-dungeon-explorers-of-time-and-pokemon-mystery-dungeon-explorers-of-darkness",
	},
	{
		id: "minecraft",
		name: "Minecraft",
		developer: "Mojang Studios",
		category: "sandbox",
		cover:"assets/images/apps.60323.14294656681058683.4d17bdd8-7026-429a-846f-cf7836bc9e56.jpg",
		status: "playing",
		icon: "material-symbols:widgets-rounded",
		rating: 5,
		hours: 100,
		platform: "PC",
		year: "2011",
		tags: ["Sandbox", "Survival", "Building"],
		description:
			"Popular sandbox and survival game developed by Mojang. I frequently played this game from 2015-2018, then started to play it less from 2019 onwards. I have fond memories playing this game during high school.",
		link: "https://www.minecraft.net/",
	},
];
