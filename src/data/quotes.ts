import type { RuntimeLanguage } from "../i18n/runtime-locales";

/**
 * 首页随机引文。
 *
 * 数据由 `public/legacy/quotes.txt` 一次性迁入：
 * - `text/author/origin` 是原文（源语言）；
 * - 译文缺失时界面回退到原文。
 */
export type QuoteLang = "ja-JP" | "en-UK" | "fr-FR" | "it-IT";

export type QuoteMode =
	| "quote"
	| "excerpt"
	| "excerptItalic"
	| "quoteTitleOnly";

export interface QuoteTranslation {
	text: string;
	author?: string;
	origin: string;
}

/** 引文译文可用的语言，与站点的运行时语言集合保持一致。 */
export type QuoteLocale = RuntimeLanguage;

export interface Quote {
	id: string;
	lang: QuoteLang;
	mode: QuoteMode;
	text: string;
	author?: string;
	origin: string;
	translations: Partial<Record<QuoteLocale, QuoteTranslation>>;
}

export const quotes: Quote[] = [
	{
		id: "quote-01",
		lang: "ja-JP",
		mode: "quote",
		text: "「奇跡も、魔法も、あるんだよ」",
		author: "美樹さやか",
		origin: "「魔法少女まどか☆マギカ」",
		translations: {
			zh_CN: {
				text: "奇迹和魔法都是存在的",
				author: "美树沙耶香",
				origin: "《魔法少女小圆》",
			},
			zh_TW: {
				text: "奇蹟和魔法都是存在的",
				author: "美樹沙耶香",
				origin: "《魔法少女小圓》",
			},
			en: {
				text: "Miracles and magic are real",
				author: "Sayaka Miki",
				origin: "Puella Magi Madoka Magica",
			},
			ja: {
				text: "奇跡も、魔法も、あるんだよ",
				author: "美樹さやか",
				origin: "「魔法少女まどか☆マギカ」",
			},
			x_ihatov: {
				text: "La miracula, et la magia, irayo",
				author: "Miki Sayaka",
				origin: "Puella Magi Madoka Magica",
			},
		},
	},
	{
		id: "quote-02",
		lang: "ja-JP",
		mode: "quote",
		text: "「あたしって、ほんとバカ」",
		author: "美樹さやか",
		origin: "「魔法少女まどか☆マギカ」",
		translations: {
			zh_CN: {
				text: "我，真是个笨蛋",
				author: "美树沙耶香",
				origin: "《魔法少女小圆》",
			},
			zh_TW: {
				text: "我，真是個笨蛋",
				author: "美樹沙耶香",
				origin: "《魔法少女小圓》",
			},
			en: {
				text: "I'm such an idiot",
				author: "Sayaka Miki",
				origin: "Puella Magi Madoka Magica",
			},
			ja: {
				text: "あたしって、ほんとバカ",
				author: "美樹さやか",
				origin: "「魔法少女まどか☆マギカ」",
			},
			x_ihatov: {
				text: "Ua, nia fatutonùm",
				author: "Miki Sayaka",
				origin: "Puella Magi Madoka Magica",
			},
		},
	},
	{
		id: "quote-03",
		lang: "ja-JP",
		mode: "quote",
		text: "「キュゥべえに騙される前の馬鹿な私を助けてあげてくれないかな」",
		author: "鹿目まどか",
		origin: "「魔法少女まどか☆マギカ」",
		translations: {
			zh_CN: {
				text: "你能去救救还没被丘比欺骗的那个笨蛋的我吗",
				author: "鹿目圆",
				origin: "《魔法少女小圆》",
			},
			zh_TW: {
				text: "你能去救救還沒被丘比欺騙的那個笨蛋的我嗎",
				author: "鹿目圓",
				origin: "《魔法少女小圓》",
			},
			en: {
				text: "Could you save me from my stupidity… before I get fooled by Kyubey?",
				author: "Madoka Kaname",
				origin: "Puella Magi Madoka Magica",
			},
			ja: {
				text: "キュゥべえに騙される前の馬鹿な私を助けてあげてくれないかな",
				author: "鹿目まどか",
				origin: "「魔法少女まどか☆マギカ」",
			},
			x_ihatov: {
				text: "Sucinuwiax no sono fatuo uem te Édamasiux Kyubem",
				author: "Kaname Madoka",
				origin: "Puella Magi Madoka Magica",
			},
		},
	},
	{
		id: "quote-04",
		lang: "ja-JP",
		mode: "quote",
		text: "「繰り返す、私は何度でも繰り返す」",
		author: "暁美ほむら",
		origin: "「魔法少女まどか☆マギカ」",
		translations: {
			zh_CN: {
				text: "轮回。无论几次，我依然选择轮回",
				author: "晓美焰",
				origin: "《魔法少女小圆》",
			},
			zh_TW: {
				text: "輪迴。無論幾次，我依然選擇輪迴",
				author: "曉美焰",
				origin: "《魔法少女小圓》",
			},
			en: {
				text: "I'll do it over… as many times as it takes",
				author: "Homura Akemi",
				origin: "Puella Magi Madoka Magica",
			},
			ja: {
				text: "繰り返す、私は何度でも繰り返す",
				author: "暁美ほむら",
				origin: "「魔法少女まどか☆マギカ」",
			},
			x_ihatov: {
				text: "Carosella, nio iarrois, ua carosella",
				author: "Akemi Homura",
				origin: "Puella Magi Madoka Magica",
			},
		},
	},
	{
		id: "quote-05",
		lang: "ja-JP",
		mode: "quote",
		text: "「終わるまでは終わらないよ」",
		author: "チト・ユーリ",
		origin: "「More One Night」",
		translations: {
			zh_CN: {
				text: "没到最后就不会结束哦",
				author: "千户、尤莉",
				origin: "《More One Night》",
			},
			zh_TW: {
				text: "沒到最後就不會結束哦",
				author: "千戶、尤莉",
				origin: "《More One Night》",
			},
			en: {
				text: "It's not over till it's over",
				author: "Chito & Yuri",
				origin: "More One Night",
			},
			ja: {
				text: "終わるまでは終わらないよ",
				author: "チト・ユーリ",
				origin: "「More One Night」",
			},
			x_ihatov: {
				text: "Unuwax ut ta Uwax",
				author: "Chito & Yūri",
				origin: "More One Night",
			},
		},
	},
	{
		id: "quote-06",
		lang: "ja-JP",
		mode: "quote",
		text: "「私、気になります！」",
		author: "千反田える",
		origin: "「氷菓」",
		translations: {
			zh_CN: {
				text: "我很好奇！",
				author: "千反田爱瑠",
				origin: "《冰菓》",
			},
			zh_TW: {
				text: "我很好奇！",
				author: "千反田愛瑠",
				origin: "《冰菓》",
			},
			en: {
				text: "I'm curious!",
				author: "Eru Chitanda",
				origin: "Hyouka",
			},
			ja: {
				text: "私、気になります！",
				author: "千反田える",
				origin: "「氷菓」",
			},
			x_ihatov: {
				text: "Ua curiosona!",
				author: "Chitanda Eru",
				origin: "Hyōka",
			},
		},
	},
	{
		id: "quote-07",
		lang: "ja-JP",
		mode: "quote",
		text: "「にゃんぱすー」",
		author: "宮内れんげ",
		origin: "「のんのんびより」",
		translations: {
			zh_CN: {
				text: "喵帕斯",
				author: "宫内莲华",
				origin: "《悠哉日常大王》",
			},
			zh_TW: {
				text: "喵帕斯",
				author: "宮內蓮華",
				origin: "《悠哉日常大王》",
			},
			en: {
				text: "Nyanpasu",
				author: "Renge Miyauchi",
				origin: "Non Non Biyori",
			},
			ja: {
				text: "にゃんぱすー",
				author: "宮内れんげ",
				origin: "「のんのんびより」",
			},
			x_ihatov: {
				text: "Nyanpasu",
				author: "Miyauchi Renge",
				origin: "Non Non Biyori",
			},
		},
	},
	{
		id: "quote-08",
		lang: "ja-JP",
		mode: "quote",
		text: "「あんまり上手くないですね」",
		author: "平沢唯・中野梓",
		origin: "「けいおん！」",
		translations: {
			zh_CN: {
				text: "不是很精彩呢",
				author: "平泽唯、中野梓",
				origin: "《轻音少女》",
			},
			zh_TW: {
				text: "不是很精彩呢",
				author: "平澤唯、中野梓",
				origin: "《輕音少女》",
			},
			en: {
				text: "You're not very good, are you?",
				author: "Yui Hirazawa & Azusa Nakano",
				origin: "K-ON!",
			},
			ja: {
				text: "あんまり上手くないですね",
				author: "平沢唯・中野梓",
				origin: "「けいおん！」",
			},
			x_ihatov: {
				text: "Nos bravona oitte",
				author: "Hirazawa Yui & Nakano Azusa",
				origin: "K-ON!",
			},
		},
	},
	{
		id: "quote-09",
		lang: "ja-JP",
		mode: "quote",
		text: "「だって、私の歌は、心の叫びだから」",
		author: "高松燈",
		origin: "「BanG Dream! It's MyGO!!!!!」",
		translations: {
			zh_CN: {
				text: "因为我的歌就是内心的呐喊",
				author: "高松灯",
				origin: "《BanG Dream! It's MyGO!!!!!》",
			},
			zh_TW: {
				text: "因為我的歌就是內心的吶喊",
				author: "高松燈",
				origin: "《BanG Dream! It's MyGO!!!!!》",
			},
			en: {
				text: "Because my song is a cry from my heart",
				author: "Tomori Takamatsu",
				origin: "BanG Dream! It's MyGO!!!!!",
			},
			ja: {
				text: "だって、私の歌は、心の叫びだから",
				author: "高松燈",
				origin: "「BanG Dream! It's MyGO!!!!!」",
			},
			x_ihatov: {
				text: "Quodde ui utawi nia sakebim cocoror",
				author: "Takamatsu Tomori",
				origin: "BanG Dream! It's MyGO!!!!!",
			},
		},
	},
	{
		id: "quote-10",
		lang: "ja-JP",
		mode: "quote",
		text: "「気持ち悪い」",
		author: "惣流・アスカ・ラングレー",
		origin: "「新世紀エヴァンゲリオン劇場版 Air/まごころを、君に」",
		translations: {
			zh_CN: {
				text: "你真恶心",
				author: "惣流·明日香·兰格雷",
				origin: "《新世纪福音战士剧场版 Air/真心为你》",
			},
			zh_TW: {
				text: "你真噁心",
				author: "惣流·明日香·蘭格雷",
				origin: "《新世紀福音戰士劇場版 Air/真心為你》",
			},
			en: {
				text: "How disgusting",
				author: "Asuka Langley Soryu",
				origin: "The End of Evangelion",
			},
			ja: {
				text: "気持ち悪い",
				author: "惣流・アスカ・ラングレー",
				origin: "「新世紀エヴァンゲリオン劇場版 Air/まごころを、君に」",
			},
			x_ihatov: {
				text: "La hakivona",
				author: "Soryū Asuka Langley",
				origin: "La Postomer Evangelioni",
			},
		},
	},
	{
		id: "quote-11",
		lang: "ja-JP",
		mode: "quote",
		text: "「私、みぞれのオーボエが好き」",
		author: "傘木希美",
		origin: "「リズと青い鳥」",
		translations: {
			zh_CN: {
				text: "我喜欢霙的双簧管",
				author: "伞木希美",
				origin: "《利兹与青鸟》",
			},
			zh_TW: {
				text: "我喜歡霙的雙簧管",
				author: "傘木希美",
				origin: "《莉茲與青鳥》",
			},
			en: {
				text: "I love Mizore's oboe",
				author: "Nozomi Kasaki",
				origin: "Liz and the Blue Bird",
			},
			ja: {
				text: "私、みぞれのオーボエが好き",
				author: "傘木希美",
				origin: "「リズと青い鳥」",
			},
			x_ihatov: {
				text: "Ua sukya Mizorei oboem",
				author: "Kasaki Nozomi",
				origin: "Liz et Aoo Avius",
			},
		},
	},
	{
		id: "quote-12",
		lang: "ja-JP",
		mode: "quote",
		text: "「そして、次の曲が始まるのです！」",
		author: "黄前久美子",
		origin: "「響け！ユーフォニアム」",
		translations: {
			zh_CN: {
				text: "于是，下一首曲子即将奏响！",
				author: "黄前久美子",
				origin: "《吹响吧！上低音号》",
			},
			zh_TW: {
				text: "於是，下一首曲子即將奏響！",
				author: "黃前久美子",
				origin: "《吹響吧！上低音號》",
			},
			en: {
				text: "And so, the next piece begins!",
				author: "Kumiko Omae",
				origin: "Sound! Euphonium",
			},
			ja: {
				text: "そして、次の曲が始まるのです！",
				author: "黄前久美子",
				origin: "「響け！ユーフォニアム」",
			},
			x_ihatov: {
				text: "Socce, posto utawi ludax!",
				author: "Ōmae Kumiko",
				origin: "Hibikasyo! Euphonium",
			},
		},
	},
	{
		id: "quote-13",
		lang: "ja-JP",
		mode: "quote",
		text: "「大人になっても、宿題っぽいのはなくなんないですね」",
		author: "霧山アン",
		origin: "「mono」",
		translations: {
			zh_CN: {
				text: "就算变成大人，类似作业的东西也还是不会消失嘛",
				author: "雾山杏",
				origin: "《mono 女孩》",
			},
			zh_TW: {
				text: "就算變成大人，類似作業的東西也還是不會消失嘛",
				author: "霧山杏",
				origin: "《mono 女孩》",
			},
			en: {
				text: "Even when you grow up, things like homework never really go away, do they?",
				author: "An Kiriyama",
				origin: "mono",
			},
			ja: {
				text: "大人になっても、宿題っぽいのはなくなんないですね",
				author: "霧山アン",
				origin: "「mono」",
			},
			x_ihatov: {
				text: "Nianne sodatata, tionem domoperide ununiza naory oitte",
				author: "Kiriyama An",
				origin: "Liz et Aoo Avius",
			},
		},
	},
	{
		id: "quote-14",
		lang: "ja-JP",
		mode: "quote",
		text: "「今、ここにいる君以外、ほかの何者にもなれない自分を認めなくてはいけない」",
		author: "樋口清太郎",
		origin: "「四畳半神話大系」",
		translations: {
			zh_CN: {
				text: "你必须接受现在的你，明白你不会成为除此以外的任何人",
				author: "樋口清太郎",
				origin: "《四叠半神话大系》",
			},
			zh_TW: {
				text: "你必須接受現在的你，明白你不會成為除此以外的任何人",
				author: "樋口清太郎",
				origin: "《四疊半神話大系》",
			},
			en: {
				text: "You must accept that you can never be anyone other than who you are, here and now",
				author: "Seitaro Higuchi",
				origin: "The Tatami Galaxy",
			},
			ja: {
				text: "今、ここにいる君以外、ほかの何者にもなれない自分を認めなくてはいけない",
				author: "樋口清太郎",
				origin: "「四畳半神話大系」",
			},
			x_ihatov: {
				text: "Sem unsizaqua iquo itos, deco sa, te imatis et tracis, ette sa ei'Gatya",
				author: "Higuchi Seitarō",
				origin: "La Cosma Camuiei Tatamiin",
			},
		},
	},
	{
		id: "quote-15",
		lang: "ja-JP",
		mode: "quote",
		text: "「生きるのは最高だったよね…」",
		author: "ユーリ",
		origin: "「少女終末旅行」",
		translations: {
			zh_CN: {
				text: "但我觉得，活着真好……",
				author: "尤莉",
				origin: "《少女终末旅行》",
			},
			zh_TW: {
				text: "但我覺得，活著真好……",
				author: "尤莉",
				origin: "《少女終末旅行》",
			},
			en: {
				text: "Living was the best, wasn't it…?",
				author: "Yuri",
				origin: "Girls' Last Tour",
			},
			ja: {
				text: "生きるのは最高だったよね…",
				author: "ユーリ",
				origin: "「少女終末旅行」",
			},
			x_ihatov: {
				text: "Ta Vival brevicciona oitte…",
				author: "Yūri",
				origin: "Owo Tabi Otomineì",
			},
		},
	},
	{
		id: "quote-16",
		lang: "ja-JP",
		mode: "quote",
		text: "「今日から明日の世界を変えるよ」",
		author: "花譜",
		origin: "「神椿市建設中。」",
		translations: {
			zh_CN: {
				text: "从今天起，我要改变明天的世界",
				author: "花谱",
				origin: "《神椿市建设中。》",
			},
			zh_TW: {
				text: "從今天起，我要改變明天的世界",
				author: "花譜",
				origin: "《神椿市建設中。》",
			},
			en: {
				text: "Starting today, I'll change the world of tomorrow",
				author: "Kaf",
				origin: "Kamitsubaki City Under Construction",
			},
			ja: {
				text: "今日から明日の世界を変えるよ",
				author: "花譜",
				origin: "「神椿市建設中。」",
			},
			x_ihatov: {
				text: "Imemer vertaxis cecaios asuis",
				author: "Kaf",
				origin: "Kamitsubaki-Polis Carizal.",
			},
		},
	},
	{
		id: "quote-17",
		lang: "ja-JP",
		mode: "quote",
		text: "「もし一つの『楽しい』が終わらなかったら、私は次の『楽しい』を必要としなかったと思う」",
		author: "谷川瑠璃",
		origin: "「瑠璃の宝石」",
		translations: {
			zh_CN: {
				text: "如果某一份‘快乐’永不结束，我就不会想要下一份‘快乐’了",
				author: "谷川琉璃",
				origin: "《琉璃的宝石》",
			},
			zh_TW: {
				text: "如果某一份『快樂』永不結束，我就不會想要下一份『快樂』了",
				author: "谷川琉璃",
				origin: "《琉璃的寶石》",
			},
			en: {
				text: "If one 'fun' had never ended, I don't think I would have needed the next 'fun'",
				author: "Ruri Tanigawa",
				origin: "Ruri Rocks",
			},
			ja: {
				text: "もし一つの『楽しい』が終わらなかったら、私は次の『楽しい』を必要としなかったと思う",
				author: "谷川瑠璃",
				origin: "「瑠璃の宝石」",
			},
			x_ihatov: {
				text: "Iffe do 'tanocitim' unowaqua, ua unnegawia posto 'tanocitim' oitte",
				author: "Tanigawa Ruri",
				origin: "Gemma Rurii",
			},
		},
	},
	{
		id: "quote-18",
		lang: "ja-JP",
		mode: "quoteTitleOnly",
		text: "“See you in the summer somewhere.”",
		origin: "「CITY THE ANIMATION」",
		translations: {
			zh_CN: {
				text: "让我们在夏季的某处相见。",
				origin: "《小城日常》",
			},
			zh_TW: {
				text: "讓我們在夏季的某處相見。",
				origin: "《小城日常》",
			},
			en: {
				text: "See you in the summer somewhere.",
				origin: "CITY THE ANIMATION",
			},
			ja: {
				text: "See you in the summer somewhere.",
				origin: "「CITY THE ANIMATION」",
			},
			x_ihatov: {
				text: "Awaxis uos iquis natsuin.",
				origin: "POLIS LA ANIME",
			},
		},
	},
	{
		id: "quote-19",
		lang: "ja-JP",
		mode: "quote",
		text: "「これで勝ったと思うなよ！」",
		author: "吉田優子",
		origin: "「まちカドまぞく」",
		translations: {
			zh_CN: {
				text: "不要以为这样就赢了！",
				author: "吉田优子",
				origin: "《街角魔族》",
			},
			zh_TW: {
				text: "不要以為這樣就贏了！",
				author: "吉田優子",
				origin: "《街角魔族》",
			},
			en: {
				text: "Don't think you've won just yet!",
				author: "Yuko Yoshida",
				origin: "The Demon Girl Next Door",
			},
			ja: {
				text: "これで勝ったと思うなよ！",
				author: "吉田優子",
				origin: "「まちカドまぞく」",
			},
			x_ihatov: {
				text: "Nos cangaiayo tem Firy vincata!",
				author: "Yoshida Yūko",
				origin: "La Daemonus Voicadois",
			},
		},
	},
	{
		id: "quote-20",
		lang: "ja-JP",
		mode: "quote",
		text: "「わんだほーい!☆」",
		author: "鳳えむ",
		origin: "「プロジェクトセカイ カラフルステージ！ feat. 初音ミク」",
		translations: {
			zh_CN: {
				text: "Wonderhoy!☆",
				author: "凤笑梦",
				origin: "《世界计划 彩色舞台 feat. 初音未来》",
			},
			zh_TW: {
				text: "Wonderhoy!☆",
				author: "鳳笑夢",
				origin: "《世界計畫 彩色舞台 feat. 初音未來》",
			},
			en: {
				text: "Wonderhoy!☆",
				author: "Emu Otori",
				origin: "Project SEKAI COLORFUL STAGE! feat. Hatsune Miku",
			},
			ja: {
				text: "わんだほーい!☆",
				author: "鳳えむ",
				origin: "「プロジェクトセカイ カラフルステージ！ feat. 初音ミク」",
			},
			x_ihatov: {
				text: "Wonderhoy!☆",
				author: "Ōtori Emu",
				origin: "Project CECAII IRODORO SCAENA! feat. Hatsune Miku",
			},
		},
	},
	{
		id: "quote-21",
		lang: "ja-JP",
		mode: "quote",
		text: "「世界を笑顔に！」",
		author: "弦巻こころ",
		origin: "「BanG Dream!」",
		translations: {
			zh_CN: {
				text: "为世界带来笑容！",
				author: "弦卷心",
				origin: "《BanG Dream!》",
			},
			zh_TW: {
				text: "為世界帶來笑容！",
				author: "弦卷心",
				origin: "《BanG Dream!》",
			},
			en: {
				text: "Make the world smile!",
				author: "Kokoro Tsurumaki",
				origin: "BanG Dream!",
			},
			ja: {
				text: "世界を笑顔に！",
				author: "弦巻こころ",
				origin: "「BanG Dream!」",
			},
			x_ihatov: {
				text: "La emi cecaios!",
				author: "Tsurumaki Kokoro",
				origin: "BanG Dream!",
			},
		},
	},
	{
		id: "quote-22",
		lang: "ja-JP",
		mode: "quote",
		text: "「いつも通り」",
		author: "Afterglow",
		origin: "「BanG Dream!」",
		translations: {
			zh_CN: {
				text: "像往常一样",
				author: "Afterglow",
				origin: "《BanG Dream!》",
			},
			zh_TW: {
				text: "像往常一樣",
				author: "Afterglow",
				origin: "《BanG Dream!》",
			},
			en: {
				text: "Same as always",
				author: "Afterglow",
				origin: "BanG Dream!",
			},
			ja: {
				text: "いつも通り",
				author: "Afterglow",
				origin: "「BanG Dream!」",
			},
			x_ihatov: {
				text: "Naory conititto",
				author: "Afterglow",
				origin: "BanG Dream!",
			},
		},
	},
	{
		id: "quote-23",
		lang: "ja-JP",
		mode: "quoteTitleOnly",
		text: "“The world is not beautiful, therefore it is”",
		origin: "「キノの旅」",
		translations: {
			zh_CN: {
				text: "这个世界并不美丽，然而，又因此而美丽",
				origin: "《奇诺之旅》",
			},
			zh_TW: {
				text: "這個世界並不美麗，然而，又因此而美麗",
				origin: "《奇諾之旅》",
			},
			en: {
				text: "The world is not beautiful, therefore it is",
				origin: "Kino's Journey",
			},
			ja: {
				text: "The world is not beautiful, therefore it is",
				origin: "「キノの旅」",
			},
			x_ihatov: {
				text: "Traco cecai floriodona nos, demme traca",
				origin: "Tabi Kinoi",
			},
		},
	},
	{
		id: "quote-24",
		lang: "ja-JP",
		mode: "quote",
		text: "「終わった夏が続くなら、次はどんな話をしよう。大人になった君たちと、どんな風に笑い合おう。」",
		author: "楯山文乃",
		origin: "「メカクシティリロード」",
		translations: {
			zh_CN: {
				text: "要是结束了的夏天得以继续的话，接下来会发生什么。会与长大了的你们，以什么样的方式谈笑呢。",
				author: "楯山文乃",
				origin: "《目隐都市的重载》",
			},
			zh_TW: {
				text: "要是結束了的夏天得以繼續的話，接下來會發生什麼。會與長大了的你們，以什麼樣的方式談笑呢。",
				author: "楯山文乃",
				origin: "《目隱都市的重載》",
			},
			en: {
				text: "If the summer that ended could go on, what story should we tell next? How shall we laugh together, now that you've all grown up?",
				author: "Ayano Tateyama",
				origin: "Mekakucity Reload",
			},
			ja: {
				text: "終わった夏が続くなら、次はどんな話をしよう。大人になった君たちと、どんな風に笑い合おう。",
				author: "楯山文乃",
				origin: "「メカクシティリロード」",
			},
			x_ihatov: {
				text: "Iffe natsum te Owata tsuzukax, ette oi catari irax no. Satto te Sodateta, uarawax ety oi oidèr no.",
				author: "Tateyama Ayano",
				origin: "Resis Mekakupoliei",
			},
		},
	},
	{
		id: "quote-25",
		lang: "ja-JP",
		mode: "quote",
		text: "「さようなら、全てのエヴァンゲリオン」",
		author: "碇シンジ",
		origin: "「シン・エヴァンゲリオン劇場版𝄇」",
		translations: {
			zh_CN: {
				text: "再见了，所有的新世纪福音战士",
				author: "碇真嗣",
				origin: "《新・福音战士剧场版：终》",
			},
			zh_TW: {
				text: "再見了，所有的新世紀福音戰士",
				author: "碇真嗣",
				origin: "《新・福音戰士劇場版：終》",
			},
			en: {
				text: "Goodbye, all of Evangelion",
				author: "Shinji Ikari",
				origin: "Evangelion: 3.0+1.0 Thrice Upon a Time",
			},
			ja: {
				text: "さようなら、全てのエヴァンゲリオン",
				author: "碇シンジ",
				origin: "「シン・エヴァンゲリオン劇場版𝄇」",
			},
			x_ihatov: {
				text: "Adìe, ceno Evangelion",
				author: "Ikari Shinji",
				origin: "Evangelion: 3.0+1.0 Thrice Upon a Time",
			},
		},
	},
	{
		id: "quote-26",
		lang: "ja-JP",
		mode: "excerpt",
		text: "「ああ 藍の色 夜明けと蛍」",
		author: "n-buna",
		origin: "「夜明けと蛍」",
		translations: {
			zh_CN: {
				text: "啊啊 苍蓝之色 黎明与萤火",
				author: "n-buna",
				origin: "《黎明与萤火》",
			},
			zh_TW: {
				text: "啊啊 蒼藍之色 黎明與螢火",
				author: "n-buna",
				origin: "《黎明與螢火》",
			},
			en: {
				text: "Ah, the dark blue night sky and the fireflies",
				author: "n-buna",
				origin: "Dawn and Fireflies",
			},
			ja: {
				text: "ああ 藍の色 夜明けと蛍",
				author: "n-buna",
				origin: "「夜明けと蛍」",
			},
			x_ihatov: {
				text: "Aa, iro le ai, la tomor et hotaru",
				author: "n-buna",
				origin: "Tomor et Hotaru",
			},
		},
	},
	{
		id: "quote-27",
		lang: "ja-JP",
		mode: "quoteTitleOnly",
		text: "「この夏の物語は、終わらない」",
		origin: "陽炎 Project",
		translations: {
			zh_CN: {
				text: "这个夏天的故事，永远不会结束",
				origin: "阳炎 Project",
			},
			zh_TW: {
				text: "這個夏天的故事，永遠不會結束",
				origin: "陽炎 Project",
			},
			en: {
				text: "This summer's story never ends.",
				origin: "Kagerou Project",
			},
			ja: {
				text: "この夏の物語は、終わらない",
				origin: "陽炎 Project",
			},
			x_ihatov: {
				text: "Catarim traco natsuis, unowex.",
				origin: "Project Kageroi",
			},
		},
	},
	{
		id: "quote-28",
		lang: "ja-JP",
		mode: "excerpt",
		text: "「あぁ！ 夏を今もう一回」",
		author: "Orangestar",
		origin: "「Henceforth」",
		translations: {
			zh_CN: {
				text: "啊啊 夏日如今再度",
				author: "Orangestar",
				origin: "《Henceforth》",
			},
			zh_TW: {
				text: "啊啊 夏日如今再度",
				author: "Orangestar",
				origin: "《Henceforth》",
			},
			en: {
				text: "Ah! Now hit me with the summer one more time",
				author: "Orangestar",
				origin: "Henceforth",
			},
			ja: {
				text: "あぁ！ 夏を今もう一回",
				author: "Orangestar",
				origin: "「Henceforth」",
			},
			x_ihatov: {
				text: "Ah! Natsum imany reluda ioris",
				author: "Orangestar",
				origin: "Henceforth",
			},
		},
	},
	{
		id: "quote-29",
		lang: "ja-JP",
		mode: "excerpt",
		text: "「音楽で金を稼いでいる俺たちは終わりだ」",
		author: "カンザキイオリ",
		origin: "「ダイアモンド」",
		translations: {
			zh_CN: {
				text: "拿音乐去赚钱 这样的我们已经没救了吧",
				author: "神绮一织",
				origin: "《钻石》",
			},
			zh_TW: {
				text: "拿音樂去賺錢 這樣的我們已經沒救了吧",
				author: "神綺一織",
				origin: "《鑽石》",
			},
			en: {
				text: "We're done making money with music",
				author: "Iori Kanzaki",
				origin: "Diamond",
			},
			ja: {
				text: "音楽で金を稼いでいる俺たちは終わりだ",
				author: "カンザキイオリ",
				origin: "「ダイアモンド」",
			},
			x_ihatov: {
				text: "Audipèr aural ty ua imany otatayo oitte",
				author: "Kanzaki Iori",
				origin: "Adamantum",
			},
		},
	},
	{
		id: "quote-30",
		lang: "ja-JP",
		mode: "excerpt",
		text: "「僕はいつ大人に『なった』のだろう？」",
		author: "椎名もた",
		origin: "「さよーならみなさん」",
		translations: {
			zh_CN: {
				text: "我到底是什么时候‘成为了’大人的呀？",
				author: "椎名もた",
				origin: "《诸位再～见》",
			},
			zh_TW: {
				text: "我到底是什麼時候『成為了』大人的呀？",
				author: "椎名もた",
				origin: "《諸位再～見》",
			},
			en: {
				text: "But, when did I \"become\" an adult, exactly?",
				author: "siinamota",
				origin: "Goodbye Everyone",
			},
			ja: {
				text: "僕はいつ大人に『なった』のだろう？",
				author: "椎名もた",
				origin: "「さよーならみなさん」",
			},
			x_ihatov: {
				text: "Demme de oi tempinor ua nita do \"otonùm\"?",
				author: "siinamota",
				origin: "Adìe Minus",
			},
		},
	},
	{
		id: "quote-31",
		lang: "ja-JP",
		mode: "excerpt",
		text: "「青空だけが見たいのは我儘ですか。」",
		author: "ヨルシカ",
		origin: "「ヒッチコック」",
		translations: {
			zh_CN: {
				text: "只想看着蓝天是一种任性吗。",
				author: "Yorushika",
				origin: "《希区柯克》",
			},
			zh_TW: {
				text: "只想看著藍天是一種任性嗎。",
				author: "Yorushika",
				origin: "《希區考克》",
			},
			en: {
				text: "Is it selfish to just want to look at the blue sky?",
				author: "Yorushika",
				origin: "Hitchcock",
			},
			ja: {
				text: "青空だけが見たいのは我儘ですか。",
				author: "ヨルシカ",
				origin: "「ヒッチコック」",
			},
			x_ihatov: {
				text: "Ta Aoo soram dory au'videia egosticona no.",
				author: "Yorushika",
				origin: "Hitchcock",
			},
		},
	},
	{
		id: "quote-32",
		lang: "fr-FR",
		mode: "excerptItalic",
		text: "«Au milieu de l’hiver, j’apprenais enfin qu’il y avait en moi un été invincible.»",
		author: "Albert Camus",
		origin: "Retour à Tipasa",
		translations: {
			zh_CN: {
				text: "在隆冬季节，我终于知道，在我的内心有一个不可征服的夏天。",
				author: "阿尔贝·加缪",
				origin: "《重返蒂帕萨》",
			},
			zh_TW: {
				text: "在隆冬季節，我終於知道，在我的內心有一個不可征服的夏天。",
				author: "阿爾貝·加繆",
				origin: "《重返提帕薩》",
			},
			en: {
				text: "In the depths of winter, I finally learned that within me there lay an invincible summer.",
				author: "Albert Camus",
				origin: "Return to Tipasa",
			},
			ja: {
				text: "冬の最中に、私は気がついた。私の中に不屈の夏があることを。",
				author: "アルベール・カミュ",
				origin: "「ティパサへの帰還」",
			},
			x_ihatov: {
				text: "Cardis fuyui, ua owy sciria, tem Iral do nonvincibilo natsu cardiin ui.",
				author: "Albert Camus",
				origin: "Mawaa Tipasos",
			},
		},
	},
	{
		id: "quote-33",
		lang: "it-IT",
		mode: "excerptItalic",
		text: "«Cosimo Piovasco di Rondò — Visse sugli alberi — Amò sempre la terra — Salì in cielo.»",
		author: "Italo Calvino",
		origin: "Il barone rampante",
		translations: {
			zh_CN: {
				text: "柯希莫·皮奥瓦斯科·迪·隆多——生活在树上——始终热爱大地——升入天空。",
				author: "伊塔洛·卡尔维诺",
				origin: "《树上的男爵》",
			},
			zh_TW: {
				text: "柯希莫·皮奧瓦斯科·迪·隆多——生活在樹上——始終熱愛大地——升入天空。",
				author: "伊塔洛·卡爾維諾",
				origin: "《樹上的男爵》",
			},
			en: {
				text: "Cosimo Piovasco di Rondò — Lived in tree — Always loved earth — Went into sky.",
				author: "Italo Calvino",
				origin: "The Baron in the Trees",
			},
			ja: {
				text: "コジモ・ピオヴァスコ・ディ・ロンドー — 木の上に生き — 常に大地を愛し — 空へと昇った",
				author: "イタロ・カルヴィーノ",
				origin: "「木のぼり男爵」",
			},
			x_ihatov: {
				text: "Cosimo Piovasco di Rondò — Viva ana arbus — Hisacy amoria gaiam — Sizata soros.",
				author: "Italo Calvino",
				origin: "La Baronus ana Arbus",
			},
		},
	},
	{
		id: "quote-34",
		lang: "ja-JP",
		mode: "excerpt",
		text: "「私たちの知っている葉ちゃんは、とても素直で、よく気がきいて、あれでお酒さえ飲まなければ、いいえ、飲んでも、……神様みたいないい子でした」",
		author: "太宰治",
		origin: "「人間失格」",
		translations: {
			zh_CN: {
				text: "我们认识的叶藏，又直爽又乖巧，要是不那么喝酒的话，不，即使是喝酒……也还是个像神明一样的好孩子呢。",
				author: "太宰治",
				origin: "《人间失格》",
			},
			zh_TW: {
				text: "我們認識的葉藏，又直爽又乖巧，要是不那麼喝酒的話，不，即使是喝酒……也還是個像神明一樣的好孩子呢。",
				author: "太宰治",
				origin: "《人間失格》",
			},
			en: {
				text: "The Yozo we knew was so easy-going and amusing, and if only he hadn't drunk — no, even though he did drink — he was a good boy, an angel.",
				author: "Osamu Dazai",
				origin: "No Longer Human",
			},
			ja: {
				text: "私たちの知っている葉ちゃんは、とても素直で、よく気がきいて、あれでお酒さえ飲まなければ、いいえ、飲んでも、……神様みたいないい子でした",
				author: "太宰治",
				origin: "「人間失格」",
			},
			x_ihatov: {
				text: "Yōzō te Ua scirie, sawayacone et cocoroidone, dory iffe nos vinonex — noy, nianne vine… camuyadis, nia philio itinùm.",
				author: "Dazai Osamu",
				origin: "Nio Itity Hominide",
			},
		},
	},
	{
		id: "quote-35",
		lang: "ja-JP",
		mode: "excerpt",
		text: "「己の珠に非ざることを惧れるが故に、敢て刻苦して磨こうともせず、又、己の珠なるべきを半ば信ずるが故に、碌々として瓦に伍することも出来なかった。」",
		author: "中島敦",
		origin: "「山月記」",
		translations: {
			zh_CN: {
				text: "因为害怕自己并非明珠而不敢刻苦琢磨，又因为有几分相信自己是明珠，而不能与瓦砾碌碌为伍。",
				author: "中岛敦",
				origin: "《山月记》",
			},
			zh_TW: {
				text: "因為害怕自己並非明珠而不敢刻苦琢磨，又因為有幾分相信自己是明珠，而不能與瓦礫碌碌為伍。",
				author: "中島敦",
				origin: "《山月記》",
			},
			en: {
				text: "Fearing that I might not be a jewel, I made no effort to polish myself; but half-believing that I might be a jewel, I could not rest content among the common clay.",
				author: "Atsushi Nakajima",
				origin: "The Moon Over the Mountain",
			},
			ja: {
				text: "己の珠に非ざることを惧れるが故に、敢て刻苦して磨こうともせず、又、己の珠なるべきを半ば信ずるが故に、碌々として瓦に伍することも出来なかった。",
				author: "中島敦",
				origin: "「山月記」",
			},
			x_ihatov: {
				text: "Quodde cowaia tem Ego al'unnia gemem, ette unisamia salo migakim; demme, al'fidia tem Ego ei'niax gemem, cede tem Lapitto paxy homonax.",
				author: "Nakajima Atsushi",
				origin: "La Luna Montanis",
			},
		},
	},
	{
		id: "quote-36",
		lang: "en-UK",
		mode: "excerptItalic",
		text: "“Don’t Panic”",
		author: "Douglas Adams",
		origin: "The Hitchhiker's Guide to the Galaxy",
		translations: {
			zh_CN: {
				text: "别慌",
				author: "道格拉斯·亚当斯",
				origin: "《银河系搭车指南》",
			},
			zh_TW: {
				text: "別慌",
				author: "道格拉斯·亞當斯",
				origin: "《銀河系搭車指南》",
			},
			en: {
				text: "Don’t Panic",
				author: "Douglas Adams",
				origin: "The Hitchhiker's Guide to the Galaxy",
			},
			ja: {
				text: "あわてるな",
				author: "ダグラス・アダムス",
				origin: "「銀河ヒッチハイク・ガイド」",
			},
			x_ihatov: {
				text: "Nos awatayo",
				author: "Douglas Adams",
				origin: "La Ducent Hitcii Sorofluminos",
			},
		},
	},
];
