import { useMemo, useState } from "react";
import {
  Check,
  Code2,
  Copy,
  CreditCard,
  Layers,
  Moon,
  Sliders,
  Sparkles,
  Sun,
  Table2,
  Terminal,
} from "lucide-react";
import {
  EntitlementMatrix,
  MetallicPassCard,
  ResponsiveCheckoutModal,
  type PassCardTier,
} from "../index";
import metallicPassCardSource from "../components/MetallicPassCard.tsx?raw";
import responsiveCheckoutSource from "../components/ResponsiveCheckoutModal.tsx?raw";
import entitlementMatrixSource from "../components/EntitlementMatrix.tsx?raw";

type DemoId = "pass-card" | "checkout-modal" | "entitlement-matrix";
type CodeTab = "usage" | "source" | "install";

const TIERS: { id: PassCardTier; label: string; dot: string }[] = [
  { id: "black", label: "Black Ultra", dot: "bg-[#141417] border-[#D4AF37]" },
  { id: "gold", label: "Satin Gold", dot: "bg-[#C4A364] border-[#F3E5C3]" },
  { id: "silver", label: "Titanium Silver", dot: "bg-[#CFD3DB] border-white" },
  { id: "white", label: "Ceramic White", dot: "bg-[#F5F6F8] border-[#D4D7DD]" },
];

export function PlaygroundApp() {
  const [dark, setDark] = useState(true);
  const [demo, setDemo] = useState<DemoId>("pass-card");
  const [codeTab, setCodeTab] = useState<CodeTab>("usage");
  const [copied, setCopied] = useState(false);

  // Live editable MetallicPassCard props (积木式实时调参)
  const [tier, setTier] = useState<PassCardTier>("black");
  const [title, setTitle] = useState("Ultra 高级会员 · 独享家宽");
  const [brandMonogram, setBrandMonogram] = useState("L42");
  const [holder, setHolder] = useState("DEDICATED RESIDENTIAL IP");
  const [cardNo, setCardNo] = useState("BPRO-8888-ULTR-2026");
  const [expiresText, setExpiresText] = useState("¥120 / 月起");
  const [quotaText, setQuotaText] = useState("1000 GB");
  const [actionLabel, setActionLabel] = useState("立即开通");
  const [compact, setCompact] = useState(false);

  // Live ResponsiveCheckoutModal state
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCycle, setSelectedCycle] = useState<"1m" | "3m" | "1y">("1m");

  // Live EntitlementMatrix props
  const [col1, setCol1] = useState("Plus 会员");
  const [col2, setCol2] = useState("Pro 会员");
  const [col3, setCol3] = useState("Ultra 会员");

  function toggleTheme() {
    setDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      return next;
    });
  }

  const generatedUsage = useMemo(() => {
    if (demo === "pass-card") {
      return `import { MetallicPassCard } from "@lyco-team/lilyco-ui";
import "@lyco-team/lilyco-ui/styles.css";

export function Example() {
  return (
    <MetallicPassCard
      tier="${tier}"
      brandMonogram="${brandMonogram}"
      title="${title}"
      holder="${holder}"
      cardNo="${cardNo}"
      expiresText="${expiresText}"
      quotaText="${quotaText}"
      actionLabel="${actionLabel}"${compact ? "\n      compact" : ""}
      onClick={() => console.log("Open checkout")}
    />
  );
}`;
    }
    if (demo === "checkout-modal") {
      return `import { useState } from "react";
import { MetallicPassCard, ResponsiveCheckoutModal } from "@lyco-team/lilyco-ui";
import "@lyco-team/lilyco-ui/styles.css";

export function CheckoutExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <MetallicPassCard
        tier="${tier}"
        title="${title}"
        holder="${holder}"
        cardNo="${cardNo}"
        expiresText="${expiresText}"
        quotaText="${quotaText}"
        actionLabel="${actionLabel}"
        onClick={() => setOpen(true)}
      />
      <ResponsiveCheckoutModal
        open={open}
        onClose={() => setOpen(false)}
        title="${title}"
        subtitle="桌面端垂直居中双栏 · 移动端紧凑 3D 金属卡一屏直达支付"
        desktopPreview={
          <MetallicPassCard
            tier="${tier}"
            title="${title}"
            holder="${holder}"
            cardNo="${cardNo}"
            expiresText="${expiresText}"
            quotaText="${quotaText}"
          />
        }
        mobilePreview={
          <MetallicPassCard
            tier="${tier}"
            title="${title}"
            holder="${holder}"
            cardNo="${cardNo}"
            expiresText="${expiresText}"
            quotaText="${quotaText}"
            compact
          />
        }
      >
        {/* 在此组合你的 shadcn/ui 周期选择与支付按钮 */}
      </ResponsiveCheckoutModal>
    </>
  );
}`;
    }
    return `import { EntitlementMatrix } from "@lyco-team/lilyco-ui";

export function MatrixExample() {
  return (
    <EntitlementMatrix
      featureHeader="权益项目"
      columns={[
        { id: "plus", label: "${col1}" },
        { id: "pro", label: "${col2}", accentClass: "text-emerald-500" },
        { id: "ultra", label: "${col3}", accentClass: "text-amber-500" },
      ]}
      rows={[
        { label: "月度流量", values: ["100 GB", "220 GB", "1000 GB"] },
        { label: "设备上限", values: ["3 台", "5 台", "10 台"] },
        { label: "IP 类型", values: ["高速多区", "最高优先级", "独享住宅静态 IP"] },
      ]}
    />
  );
}`;
  }, [
    demo,
    tier,
    brandMonogram,
    title,
    holder,
    cardNo,
    expiresText,
    quotaText,
    actionLabel,
    compact,
    col1,
    col2,
    col3,
  ]);

  const activeSource = useMemo(() => {
    if (demo === "pass-card") return metallicPassCardSource;
    if (demo === "checkout-modal") return responsiveCheckoutSource;
    return entitlementMatrixSource;
  }, [demo]);

  const installSnippet = `# 1. 安装 @lyco-team/lilyco-ui 与对等依赖（React 19 + Tailwind v4 + shadcn/ui）
npm install @lyco-team/lilyco-ui react-parallax-tilt lucide-react vaul

# 2. 在入口 CSS 或 main.tsx 引入样式（自带 Tailwind v4 @source 与流光动效）
# import "@lyco-team/lilyco-ui/styles.css";

# 3. 或者零黑盒 shadcn 风格：
# 直接点击「完整源码」一键复制到你的 src/components/ui/ 目录！`;

  const displayedCode =
    codeTab === "usage"
      ? generatedUsage
      : codeTab === "source"
      ? activeSource
      : installSnippet;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(displayedCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Studio Top Bar */}
      <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white font-bold text-xs">
              UI
            </div>
            <div className="min-w-0">
              <div className="font-bold text-sm tracking-tight flex items-center gap-1.5">
                <span>@lyco-team/lilyco-ui</span>
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-mono text-emerald-500">
                  v0.1
                </span>
              </div>
              <div className="hidden sm:block text-[11px] text-muted-foreground truncate">
                高效信息展示 · 高级感 React + shadcn/ui 交互组件工坊
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="切换明暗主题"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border bg-card hover:bg-accent cursor-pointer"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href="https://github.com/Lyco-team/lilyco-ui"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border bg-card px-3 text-xs font-medium hover:bg-accent"
            >
              GitHub
            </a>
          </div>
        </div>
      </header>

      {/* Component Picker Strip */}
      <div className="border-b bg-card/50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-2.5">
          {(
            [
              { id: "pass-card", label: "3D 金属会员卡", icon: CreditCard },
              { id: "checkout-modal", label: "响应式买卡收银台", icon: Layers },
              { id: "entitlement-matrix", label: "自适应权益矩阵", icon: Table2 },
            ] as const
          ).map(({ id, label, icon: Icon }) => {
            const active = demo === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setDemo(id)}
                className={`inline-flex min-h-10 items-center gap-2 rounded-lg border px-3 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "border-emerald-500/60 bg-emerald-500/12 text-emerald-600 dark:text-emerald-400"
                    : "bg-card text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            );
          })}
          <a href="?guide=moji" className="inline-flex min-h-11 items-center rounded-lg border bg-card px-3 text-sm hover:bg-accent">
            墨页设计规范 ↗
          </a>
        </div>
      </div>

      {/* Main 2-Column Studio Workspace */}
      <main className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-5 p-4 lg:grid-cols-12">
        {/* Left: Live Interactive Stage */}
        <section className="lg:col-span-7 flex flex-col gap-4 min-w-0">
          <div className="stage-grid relative flex min-h-[340px] sm:min-h-[420px] flex-col items-center justify-center rounded-2xl border bg-card/60 p-5 sm:p-8">
            <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border bg-background/90 px-2.5 py-1 text-[11px] text-muted-foreground">
              <Sparkles className="h-3 w-3 text-emerald-500" />
              实时交互预览（支持鼠标 3D 视差）
            </div>

            {demo === "pass-card" && (
              <div className="w-full max-w-[360px] pt-6">
                <MetallicPassCard
                  tier={tier}
                  brandMonogram={brandMonogram}
                  title={title}
                  holder={holder}
                  cardNo={cardNo}
                  expiresText={expiresText}
                  quotaText={quotaText}
                  actionLabel={actionLabel}
                  compact={compact}
                  onClick={() => setModalOpen(true)}
                />
              </div>
            )}

            {demo === "checkout-modal" && (
              <div className="w-full max-w-[360px] space-y-4 pt-6 text-center">
                <MetallicPassCard
                  tier={tier}
                  brandMonogram={brandMonogram}
                  title={title}
                  holder={holder}
                  cardNo={cardNo}
                  expiresText={expiresText}
                  quotaText={quotaText}
                  actionLabel="点击弹出收银台"
                  onClick={() => setModalOpen(true)}
                />
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-sm font-semibold text-white hover:bg-emerald-500 cursor-pointer"
                >
                  <CreditCard className="h-4 w-4" />
                  预览桌面居中 / 手机一屏收银台
                </button>
              </div>
            )}

            {demo === "entitlement-matrix" && (
              <div className="w-full pt-8">
                <EntitlementMatrix
                  featureHeader="权益项目"
                  columns={[
                    { id: "plus", label: col1 },
                    { id: "pro", label: col2, accentClass: "text-emerald-500" },
                    { id: "ultra", label: col3, accentClass: "text-amber-500" },
                  ]}
                  rows={[
                    { label: "月度流量", values: ["100 GB", "220 GB", "1000 GB"] },
                    { label: "同时在线设备", values: ["3 台", "5 台", "10 台"] },
                    { label: "线路 / IP", values: ["多区高速", "最高优先级", "独享住宅静态 IP"] },
                    { label: "生态福利", values: ["免费漫画+音乐", "免费漫画+音乐", "全部福利+1对1"] },
                  ]}
                />
              </div>
            )}
          </div>

          {/* Live Code Export Panel */}
          <div className="overflow-hidden rounded-2xl border bg-card">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-muted/40 px-3 py-2">
              <div className="flex items-center gap-1">
                {(
                  [
                    { id: "usage", label: "使用代码 (TSX)", icon: Code2 },
                    { id: "source", label: "完整源码 (免安装直拷)", icon: Layers },
                    { id: "install", label: "安装指引", icon: Terminal },
                  ] as const
                ).map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setCodeTab(id)}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium cursor-pointer ${
                      codeTab === id
                        ? "bg-background text-foreground shadow-2xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-600 px-3 text-xs font-semibold text-white hover:bg-emerald-500 cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "已复制" : "一键复制"}
              </button>
            </div>
            <pre className="max-h-[300px] overflow-auto p-4 text-xs leading-relaxed font-mono text-foreground/90">
              <code>{displayedCode}</code>
            </pre>
          </div>
        </section>

        {/* Right: Live Props & Style Customizer (积木参数面板) */}
        <aside className="lg:col-span-5 rounded-2xl border bg-card p-4 sm:p-5 space-y-4 h-fit">
          <div className="flex items-center gap-2 border-b pb-3">
            <Sliders className="h-4 w-4 text-emerald-500" />
            <div>
              <div className="font-semibold text-sm">实时参数与样式配置器</div>
              <div className="text-xs text-muted-foreground">
                修改任意参数，左侧预览与 TSX 代码实时同步生成
              </div>
            </div>
          </div>

          {demo !== "entitlement-matrix" ? (
            <div className="space-y-3.5">
              {/* Tier Palette Picker */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">
                  金属材质主题 (`tier`)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {TIERS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTier(item.id)}
                      className={`flex min-h-11 items-center gap-2 rounded-xl border px-3 text-xs font-medium cursor-pointer ${
                        tier === item.id
                          ? "border-emerald-500 bg-emerald-500/10 text-foreground"
                          : "bg-background text-muted-foreground hover:bg-accent"
                      }`}
                    >
                      <span className={`h-3.5 w-3.5 rounded-full border ${item.dot}`} />
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1 text-xs">
                  <span className="text-muted-foreground">标题 (`title`)</span>
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full min-h-10 rounded-lg border bg-background px-3 text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs">
                  <span className="text-muted-foreground">品牌徽标 (`brandMonogram`)</span>
                  <input
                    value={brandMonogram}
                    onChange={(e) => setBrandMonogram(e.target.value)}
                    className="w-full min-h-10 rounded-lg border bg-background px-3 text-sm font-mono"
                  />
                </label>
                <label className="space-y-1 text-xs">
                  <span className="text-muted-foreground">卡号 (`cardNo`)</span>
                  <input
                    value={cardNo}
                    onChange={(e) => setCardNo(e.target.value)}
                    className="w-full min-h-10 rounded-lg border bg-background px-3 text-sm font-mono"
                  />
                </label>
                <label className="space-y-1 text-xs">
                  <span className="text-muted-foreground">持卡人/副标 (`holder`)</span>
                  <input
                    value={holder}
                    onChange={(e) => setHolder(e.target.value)}
                    className="w-full min-h-10 rounded-lg border bg-background px-3 text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs">
                  <span className="text-muted-foreground">价格/有效期 (`expiresText`)</span>
                  <input
                    value={expiresText}
                    onChange={(e) => setExpiresText(e.target.value)}
                    className="w-full min-h-10 rounded-lg border bg-background px-3 text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs">
                  <span className="text-muted-foreground">配额胶囊 (`quotaText`)</span>
                  <input
                    value={quotaText}
                    onChange={(e) => setQuotaText(e.target.value)}
                    className="w-full min-h-10 rounded-lg border bg-background px-3 text-sm"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
                <label className="space-y-1 text-xs">
                  <span className="text-muted-foreground">按钮文案 (`actionLabel`)</span>
                  <input
                    value={actionLabel}
                    onChange={(e) => setActionLabel(e.target.value)}
                    className="w-full min-h-10 rounded-lg border bg-background px-3 text-sm"
                  />
                </label>
                <label className="flex min-h-10 items-center gap-2 rounded-lg border bg-background px-3 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={compact}
                    onChange={(e) => setCompact(e.target.checked)}
                    className="accent-emerald-500"
                  />
                  <span>紧凑模式 (`compact`)</span>
                </label>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <label className="block space-y-1 text-xs">
                <span className="text-muted-foreground">档位 1 名称</span>
                <input
                  value={col1}
                  onChange={(e) => setCol1(e.target.value)}
                  className="w-full min-h-10 rounded-lg border bg-background px-3 text-sm"
                />
              </label>
              <label className="block space-y-1 text-xs">
                <span className="text-muted-foreground">档位 2 名称</span>
                <input
                  value={col2}
                  onChange={(e) => setCol2(e.target.value)}
                  className="w-full min-h-10 rounded-lg border bg-background px-3 text-sm"
                />
              </label>
              <label className="block space-y-1 text-xs">
                <span className="text-muted-foreground">档位 3 名称</span>
                <input
                  value={col3}
                  onChange={(e) => setCol3(e.target.value)}
                  className="w-full min-h-10 rounded-lg border bg-background px-3 text-sm"
                />
              </label>
            </div>
          )}
        </aside>
      </main>

      {/* Live Interactive Checkout Modal Demo */}
      <ResponsiveCheckoutModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={title}
        subtitle="桌面端垂直居中双栏 · 移动端紧凑 3D 金属卡一屏直达支付"
        desktopPreview={
          <MetallicPassCard
            tier={tier}
            brandMonogram={brandMonogram}
            title={title}
            holder={holder}
            cardNo={cardNo}
            expiresText={expiresText}
            quotaText={quotaText}
          />
        }
        mobilePreview={
          <MetallicPassCard
            tier={tier}
            brandMonogram={brandMonogram}
            title={title}
            holder={holder}
            cardNo={cardNo}
            expiresText={expiresText}
            quotaText={quotaText}
            compact
          />
        }
      >
        <div className="space-y-3">
          <div className="text-xs font-medium text-muted-foreground">选择周期</div>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: "1m", label: "按月", price: "¥120" },
                { id: "3m", label: "按季 9折", price: "¥324" },
                { id: "1y", label: "按年 8折", price: "¥1152" },
              ] as const
            ).map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCycle(c.id)}
                className={`min-h-11 rounded-lg border p-2 text-left text-xs cursor-pointer ${
                  selectedCycle === c.id
                    ? "border-emerald-500 bg-emerald-500/10"
                    : "hover:bg-accent"
                }`}
              >
                <div className="font-semibold">{c.label}</div>
                <div className="font-mono text-sm font-bold mt-0.5">{c.price}</div>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setModalOpen(false)}
            className="w-full min-h-11 rounded-xl bg-emerald-600 text-sm font-semibold text-white hover:bg-emerald-500 cursor-pointer"
          >
            立即开通（演示关闭）
          </button>
        </div>
      </ResponsiveCheckoutModal>
    </div>
  );
}
