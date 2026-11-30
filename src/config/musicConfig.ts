import type { MusicPlayerConfig } from "../types/musicConfig";

// 音乐播放器配置
export const musicPlayerConfig: MusicPlayerConfig = {
	// 是否在导航栏显示音乐播放器入口
	showInNavbar: true,

	// 是否在侧边栏显示音乐播放器组件
	showInSidebar: true,

	// 使用方式："meting" 使用 Meting API，"local" 使用本地音乐列表
	mode: "local",

	// 默认音量 (0-1)
	volume: 0.7,

	// 播放模式：'list'=列表循环, 'one'=单曲循环, 'random'=随机播放
	playMode: "random",

	// 是否显启用歌词
	showLyrics: true,

	// 是否启用底部悬浮歌词（桌面端为三行歌词，移动端为一行歌词，播放时显示允许手动关闭，重新播放后会再次展示）
	showFloatingLyrics: true,

	// Meting API 配置
	meting: {
		// Meting API 地址
		// 默认使用官方 API，也可以使用自定义 API
		api: "https://api.i-meto.com/meting/api?server=:server&type=:type&id=:id&r=:r",
		// 音乐平台：netease=网易云音乐, tencent=QQ音乐, kugou=酷狗音乐, xiami=虾米音乐, baidu=百度音乐
		server: "netease",
		// 类型：song=单曲, playlist=歌单, album=专辑, search=搜索, artist=艺术家
		type: "playlist",
		// 歌单/专辑/单曲 ID 或搜索关键词
		id: "1833805540",
		// 认证 token（可选）
		auth: "",
		// 备用 API 配置（当主 API 失败时使用）
		fallbackApis: [
			"https://api.injahow.cn/meting/?server=:server&type=:type&id=:id",
			"https://api.moeyao.cn/meting/?server=:server&type=:type&id=:id",
		],
	},

	// 本地音乐配置（当 mode 为 'local' 时使用）
	// 1. 支持传入歌词文件的路径
	// lrc: "/assets/music/lrc/使一颗心免于哀伤-哼唱.lrc",
	// 2. 或者直接填入歌词字符串内容
	// lrc: "[00:00.00]歌词内容...",
	local: {
		playlist: [
			{
				name: "皎洁的笑颜 Moonlike Smile",
				artist: "陈致逸,HOYO-MiX",
				url: "https://blogstorage.lettery.cc.cd/music/%E9%99%88%E8%87%B4%E9%80%B8%2CHOYO-MiX%20-%20%E7%9A%8E%E6%B4%81%E7%9A%84%E7%AC%91%E9%A2%9C%20Moonlike%20Smile.flac",
				cover:
					"https://p1.music.126.net/_U__1_DT6eLbvObNtK3apg==/109951165849462124.jpg",
				lrc: "",
			},
			{
				name: "琴弦呀，琴弦 O Strings, My Strings",
				artist: "HOYO-MiX",
				url: "https://blogstorage.lettery.cc.cd/music/HOYO-MiX%20-%20%E7%90%B4%E5%BC%A6%E5%91%80%EF%BC%8C%E7%90%B4%E5%BC%A6%20O%20Strings%2C%20My%20Strings.flac",
				cover:
					"https://p2.music.126.net/330QHr0gdVzDm41ecd0RJw==/109951173956314131.jpg",
				lrc: "/assets/music/lrc/琴弦呀，琴弦 O Strings, My Strings-HOYO-MiX.lrc",
			},
			{
				name: "雪色的再会 Snowy Reunion",
				artist: "HOYO-MiX",
				url: "https://blogstorage.lettery.cc.cd/music/HOYO-MiX%20-%20%E9%9B%AA%E8%89%B2%E7%9A%84%E5%86%8D%E4%BC%9A%20Snowy%20Reunion.flac",
				cover:
					"https://p2.music.126.net/330QHr0gdVzDm41ecd0RJw==/109951173956314131.jpg",
				lrc: "",
			},
		],
	},
};
