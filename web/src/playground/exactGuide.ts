import type { ExactUnitId } from "./ExactComponentInspector";

// Placement, integration and constraint are kept together with the selectable demo.
export const exactGuide = {
  all: [
    "品牌专题首页、展台轮播。",
    "用 initialChapter 选起点，autoAdvance 控制章节衔接。",
    "有连续闪光，提供跳过入口，不用作后台加载页。",
  ],
  Prologue: [
    "活动首次打开时引导进入正文。",
    "让 onSkipChapter 和 onChangeChapter 通向同一个正文入口。",
    "回访用户直接进入正文，避免反复等待。",
  ],
  VersionView: [
    "教程换章或作品编号揭示。",
    "version 传字符串 1 到 6，切换编号时同步更换 key。",
    "它只绘制编号，不负责路由或播放下一段。",
  ],
  Effect1: [
    "点击确认后的同心波纹。",
    "传入 color1、color2 与 standalone。用事件计数作 key 重播。",
    "第二色应接近底色，避免遮住操作反馈。",
  ],
  Effect2: [
    "首次达成目标、收藏成功。",
    "传入 color 与 standalone，放在图标的定位容器内。",
    "每次成功只触发一次，别绑定高频鼠标移动。",
  ],
  Effect3: [
    "游戏成就或重点功能解锁。",
    "用 color 设置描边色，standalone 启动交叉光线。",
    "适合深底短反馈，正文区域应避免闪光。",
  ],
  Version1: [
    "角色或品牌首次登场。",
    "用 onChangeChapter 接续人物介绍。",
    "内置剪影和落字，替换品牌字样时选 RadialOrbStage。",
  ],
  Version2: [
    "音乐封面发布、全屏视觉片头。",
    "完整月光折射保留 4.8 秒百叶、6 秒光束和约 11.9 秒收尾。",
    "只想叠在自己的海报上，请选 MoonlightBeams。",
  ],
  MoonlightShutters: [
    "两张海报切换时覆盖画面。",
    "放进相对定位的父容器，切换素材时更新 replayKey。",
    "约 1.5 秒后遮罩结束，内容切换由宿主负责。",
  ],
  MoonlightPoster: [
    "活动预告页需要独立的三层海报揭示。",
    "独立时间轴从零播放，paused 可冻结海报及伪元素。",
    "自带图案，展示自己的封面时只叠加光束和百叶。",
  ],
  MoonlightBeams: [
    "唱片封面、暗色主视觉的放射光。",
    "在封面后写入组件，使光线覆盖图片。更新 replayKey 重新点亮。",
    "白色光束持续约 4.55 秒，浅色背景对比度较低。",
  ],
  Version3: [
    "礼盒揭晓、纪念勋章展示。",
    "先确认业务已成功，再挂载动画，onChangeChapter 切到结果卡。",
    "不能用动画结束事件决定发奖。",
  ],
  Version4: [
    "多主题发布或跨栏目转场。",
    "对撞收束后用 onChangeChapter 展开内容。",
    "四象限只是视觉分区，分类导航需另设按钮。",
  ],
  Version5: [
    "插画节、创作工具或色彩主题活动。",
    "把这一章放在画廊入口，结束后卸载。",
    "色彩快速变化，应为减少动态效果的用户提供静态封面。",
  ],
  Version6: [
    "多作品预告收尾，转向作品目录。",
    "在 onChangeChapter 中展示目录。",
    "需要可换内容的分栏时选 SplitShutterStage。",
  ],
  ExactMenu: [
    "专题站的全屏目录。",
    "由父组件控制 state，onClose 改为 close，onNavigate 映射到站内路由。",
    "路由名称固定，后台多级导航更适合常规侧栏。",
  ],
  LastChapter: [
    "活动结尾的链接和回访入口。",
    "用 onNavigate 接管菜单跳转，发布前逐个核对目标地址。",
    "检查内置社交链接和素材是否适合自己的站点。",
  ],
} satisfies Record<ExactUnitId, [string, string, string]>;
