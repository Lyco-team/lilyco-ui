const examples = {
  "effects-123": [
    "RingRippleBurst, RadialSparkBurst, CrossFlashBurst",
    "收藏反馈用波纹，奖励揭晓用烟花，关键解锁用交叉光。选一种即可，演示中分三栏对比。",
    `<div style={{display:"flex",height:"100%"}}>
      <div style={{position:"relative",flex:1}}><RingRippleBurst size={140} loop /></div>
      <div style={{position:"relative",flex:1}}><RadialSparkBurst size={140} loop /></div>
      <div style={{position:"relative",flex:1}}><CrossFlashBurst loop /></div>
    </div>`,
  ],
  viewfinder: [
    "ViewfinderReveal",
    "章节标题入场。传入短标题，较长说明放在动效区域外。",
    '<ViewfinderReveal title="LILYCO UI" subtitle="VIEWFINDER REVEAL PRIMITIVE" />',
  ],
  "v2-beam": [
    "LightBeamStage",
    "品牌发布时自定义两段标题。需要原版时序时选择精确版 Version2。",
    '<LightBeamStage title="第一幕" stage2Title="新作发布" />',
  ],
  "v3-box": [
    "MagicBoxStage",
    "解锁礼盒后放入自己的奖品信息，业务确认成功后再挂载。",
    '<MagicBoxStage title="礼物已送达" />',
  ],
  "v4-quad": [
    "QuadrantCollideStage",
    "多主题发布页的章节衔接，传入四种配色。",
    '<QuadrantCollideStage colors={["#283c5f","#c45c66","#4aa9a4","#faf7d9"]} />',
  ],
  "v5-paint": [
    "PaintBounceStage",
    "绘画工具或儿童创作专题的短片头，避免在表单操作期间播放。",
    '<PaintBounceStage title="调色室" />',
  ],
  "v6-split": [
    "SplitShutterStage",
    "四栏作品预览。关闭结尾快门可让画面停留供阅读。",
    "<SplitShutterStage closeShutter={false} />",
  ],
  shutter: [
    "ShutterWipe",
    "切换封面时遮住旧内容，按动线选择开合方向。",
    '<ShutterWipe strips={4} direction="vertical">下一章</ShutterWipe>',
  ],
  "radial-btn": [
    "RadialFillButton",
    "主操作按钮。图标按钮需要提供可读的 aria-label。",
    '<RadialFillButton variant="pill" fillColor="#4aa9a4">查看详情</RadialFillButton>',
  ],
  stitched: [
    "StitchedFrame",
    "为展示卡添加装饰边框。预留内边距，让吊饰避开文字。",
    '<StitchedFrame rounded ornaments={[{id:"star",left:"18%",length:90,kind:"star"}]}>作品集</StitchedFrame>',
  ],
} as const;
export function motionGuide(mode: keyof typeof examples) {
  const [imports, scene, markup] = examples[mode];
  return {
    scene,
    files: imports.split(", "),
    code: `import { ${imports} } from "@lyco-team/lilyco-ui";
import "@lyco-team/lilyco-ui/styles.css";

export function Demo() {
  return <div style={{position:"relative", height:420, overflow:"hidden", background:"#283c5f"}}>
    ${markup}
  </div>;
}`,
  };
}
