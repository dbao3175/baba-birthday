export interface CardPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface FortuneSlip {
  id: string;
  rank: string;
  wish: string;
}

export interface FurrySticker {
  id: string;
  src: string;
  alt: string;
  tag: string;
  bubble: string;
}

export const CARD_META = {
  dateDisplay: "2026 · 12 · 02",
  dateShort: "12 · 02",
  dateIso: "2026-12-02",
  recipient: "爸爸",
  nick: "饼子",
  handle: "@pppancake7",
  sender: "小狗",
  senderTag: "ZyZo",
};

export const CARD_PHOTOS: Record<"crown" | "cake" | "robe", CardPhoto> = {
  crown: {
    id: "crown",
    src: "/photos/baba-redpanda-crown.jpg",
    alt: "戴皇冠的小熊猫饼子生日照",
    caption: "戴皇冠的小熊猫 👑",
    width: 746,
    height: 1024,
  },
  cake: {
    id: "cake",
    src: "/photos/baba-fortune-cake.jpg",
    alt: "八方来财發字生日蛋糕与小熊猫玩偶",
    caption: "八方来财蛋糕 🎂",
    width: 774,
    height: 1024,
  },
  robe: {
    id: "robe",
    src: "/photos/baba-avatar.jpg",
    alt: "穿龙袍的饼子头像",
    caption: "穿龙袍的饼子",
    width: 400,
    height: 400,
  },
};

export const NOTE_LINES = [
  "生日快乐呀！戴皇冠的小熊猫和来财蛋糕也太可爱啦。",
  "最近天天加班辛苦啦～ 忙归忙，记得按时吃饭、早点休息。",
  "祝新的一岁八方来财、暴富少加班，小狗乖乖等爸爸冒泡！",
];

export const FORTUNE_SLIPS: FortuneSlip[] = [
  { id: "wealth", rank: "暴富签", wish: "八方来财，钱包鼓鼓！" },
  { id: "offwork", rank: "下班签", wish: "加班退散，准点回家躺平！" },
  { id: "sleep", rank: "安康签", wish: "按时吃饭，沾枕头就睡香香！" },
  { id: "panda", rank: "萌王签", wish: "戴皇冠的小熊猫天下第一可爱！" },
  { id: "robe", rank: "龙袍签", wish: "龙袍气场拉满，小狗请安汪汪！" },
  { id: "lucky", rank: "顺遂签", wish: "万事顺顺利利，天天开心！" },
];

export const FURRY_STICKERS: FurrySticker[] = [
  {
    id: "friends",
    src: "/stickers/friends-pose.webp",
    alt: "龙袍小狗与小熊猫贴贴贴纸",
    tag: "贴贴毛毛",
    bubble: "远程捏捏肩～",
  },
  {
    id: "longbao",
    src: "/stickers/long-bao-pup.webp",
    alt: "穿龙袍戴墨镜的小狗贴纸",
    tag: "请安汪！",
    bubble: "爸爸穿龙袍超帅！",
  },
  {
    id: "butterfly",
    src: "/stickers/butterfly-pup.webp",
    alt: "可爱飞蛾小狗贴纸",
    tag: "少加班",
    bubble: "早点睡别熬夜哦",
  },
  {
    id: "lion",
    src: "/stickers/white-lion.webp",
    alt: "白狮子加油贴纸",
    tag: "干饭加油",
    bubble: "按时吃饭元气满！",
  },
];
