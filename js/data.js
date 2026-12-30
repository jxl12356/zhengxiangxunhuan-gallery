/* 正向循环 AI 创造力作品馆 —— 模拟作品数据（仅用于视觉原型） */

const CATEGORIES = ["小游戏", "互动应用", "学习工具", "创意网页"];

const CATEGORY_COLORS = {
  "小游戏":  { bg: "#FCE9D9", ink: "#B25E1B" },
  "互动应用": { bg: "#EAE4F6", ink: "#6A4FA3" },
  "学习工具": { bg: "#E2EEDD", ink: "#3E7A46" },
  "创意网页": { bg: "#E4EAF2", ink: "#44618F" }
};

const WORKS = [
  {
    id: "work_001",
    title: "星际躲避",
    student: "跳跳虎",
    category: "小游戏",
    featured: true,
    date: "2026-12-20",
    desc: "操控小飞船左右移动，躲开迎面飞来的陨石，坚持得越久分数越高。",
    demo: "catch",
    motif: "space",
    story: {
      original: "跳跳虎想要一个「自己能控制的那种小游戏」，而不是只能看的动画。为了让陨石的速度「刚好躲得开又不无聊」，一共试了 11 次参数。"
    },
    palette: { bg: "#1D2733", a: "#F2A154", b: "#7FD1C1" }
  },
  {
    id: "work_002",
    title: "记忆翻翻乐",
    student: "小柿子",
    category: "小游戏",
    featured: true,
    date: "2026-12-19",
    desc: "翻开两张一样的卡片就算配对成功，试试最少几步能全部翻完。",
    demo: "memory",
    motif: "memory",
    story: {
      original: "小柿子想给低年级的同学做一个练记忆力的游戏。最难的部分是「点太快时卡片会乱翻」，后来她学会了加一个「翻牌冷却时间」。"
    },
    palette: { bg: "#F6EFE3", a: "#E8875A", b: "#8FAE8B" }
  },
  {
    id: "work_003",
    title: "汉字笔顺小课堂",
    student: "毛毛",
    category: "学习工具",
    featured: false,
    date: "2026-12-18",
    desc: "一笔一笔演示汉字的笔画顺序，跟着写一遍，再也不写倒笔划。",
    demo: "stroke",
    motif: "stroke",
    story: {
      original: "毛毛发现自己写「木」总是先写撇。他想做一个能慢慢演示每一笔的工具，让一年级的妹妹跟着学。"
    },
    palette: { bg: "#FBF6EC", a: "#D9A441", b: "#4E6E58" }
  },
  {
    id: "work_004",
    title: "口算闯关",
    student: "闪电侠",
    category: "学习工具",
    featured: true,
    date: "2026-12-17",
    desc: "三道口算题答对就能过关，题是自己出的，专治马虎。",
    demo: "quiz",
    motif: "math",
    story: {
      original: "闪电侠每次口算都错在进位。他给自己出了一组「专挑我会算错」的题，答错会显示正确的思考步骤。"
    },
    palette: { bg: "#F3E9D2", a: "#C96F2E", b: "#557C83" }
  },
  {
    id: "work_005",
    title: "虚拟宠物饲养员",
    student: "糖果",
    category: "互动应用",
    featured: false,
    date: "2026-12-16",
    desc: "领养一只电子小猫，点一点喂食、摸头，看它开心到跳起来。",
    demo: "pet",
    motif: "pet",
    story: {
      original: "糖果养不了真的猫，就决定自己「做」一只。她给小猫设计了三种表情：饿、开心、超级开心。"
    },
    palette: { bg: "#FBEAE6", a: "#E37B5C", b: "#7BA3C4" }
  },
  {
    id: "work_006",
    title: "我的线上画廊",
    student: "小画家阿哲",
    category: "创意网页",
    featured: false,
    date: "2026-12-15",
    desc: "一块可以随意涂鸦的画布，选个颜色，把你的大作画在这里。",
    demo: "draw",
    motif: "gallery",
    story: {
      original: "阿哲的美术作业本快用完了，于是他把画搬到了网页上。他最得意的是换颜色不用换笔。"
    },
    palette: { bg: "#F4F1EA", a: "#5E8C61", b: "#D98E32" }
  },
  {
    id: "work_007",
    title: "天气穿搭助手",
    student: "小赵",
    category: "互动应用",
    featured: false,
    date: "2026-12-14",
    desc: "选一选今天的天气和温度，它告诉你该穿短袖还是加外套。",
    demo: "weather",
    motif: "weather",
    story: {
      original: "小赵每天早上都纠结穿什么。他把奶奶的穿衣经验做成了网页：「春捂秋冻」也被写进了规则里。"
    },
    palette: { bg: "#E8F0F2", a: "#E3A93C", b: "#6C9A8B" }
  },
  {
    id: "work_008",
    title: "贪吃蛇大作战",
    student: "键盘侠小林",
    category: "小游戏",
    featured: false,
    date: "2026-12-13",
    desc: "经典贪吃蛇，吃豆豆身体会越来越长，撞墙就Game Over。",
    demo: "snake",
    motif: "snake",
    story: {
      original: "小林说这是「给爸爸做的游戏」，因为爸爸小时候在诺基亚上玩过。蛇加速的瞬间最有当年内味儿。"
    },
    palette: { bg: "#22261F", a: "#8CBF5A", b: "#D9C87B" }
  },
  {
    id: "work_009",
    title: "二十四节气翻翻卡",
    student: "豆豆",
    category: "创意网页",
    featured: false,
    date: "2026-12-12",
    desc: "一张张翻看二十四节气卡片，每个节气配了一句老话。",
    demo: "solar",
    motif: "solar",
    story: {
      original: "豆豆在爷爷的日历上发现了节气，觉得「像大自然的日程表」。她给每个节气都配了一句爷爷教的老话。"
    },
    palette: { bg: "#F2EEE4", a: "#A8663F", b: "#5D7F5B" }
  },
  {
    id: "work_010",
    title: "单位换算小助手",
    student: "小数点",
    category: "学习工具",
    featured: false,
    date: "2026-12-11",
    desc: "米和厘米、元和分总是搞混？输入数字，一秒换算清楚。",
    demo: "convert",
    motif: "convert",
    story: {
      original: "小数点考试时把 3 米写成了 3 厘米，被同桌笑了三天。这个工具是他「复仇」的产物。"
    },
    palette: { bg: "#EFF2F4", a: "#48749B", b: "#C9903E" }
  },
  {
    id: "work_011",
    title: "校园垃圾分类挑战",
    student: "环保小卫士",
    category: "互动应用",
    featured: false,
    date: "2026-12-10",
    desc: "垃圾卡片投进正确的桶里，投错会有讲解弹出。",
    demo: "static",
    motif: "recycle",
    story: {
      original: "环保小卫士发现班里的垃圾桶总是被投错。他的目标是让全校同学玩一遍就再也分不错。"
    },
    palette: { bg: "#EAF2E6", a: "#5C8A4E", b: "#C77B3B" }
  },
  {
    id: "work_012",
    title: "反义词配对机",
    student: "小小语言家",
    category: "学习工具",
    featured: false,
    date: "2026-12-09",
    desc: "点击词语找到它的反义词，连对三次有惊喜特效。",
    demo: "static",
    motif: "words",
    story: {
      original: "小小语言家背反义词总是背了就忘，于是把词语表变成了小游戏。他说「玩过一遍就忘不掉了」。"
    },
    palette: { bg: "#F5EFE9", a: "#B45A7B", b: "#4E7B8C" }
  }
];

/* 每个分类的宣传语（分类入口用） */
const CATEGORY_INTRO = {
  "小游戏": "能玩的都是真本事",
  "互动应用": "点一下，就有反应",
  "学习工具": "自己做的，更会用",
  "创意网页": "把想法画在网上"
};
