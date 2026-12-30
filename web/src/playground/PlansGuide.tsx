import { useState } from "react";
import { PlanTierCard, PlanTierGrid } from "../components/PlanTierCard";
import "../components/plans.css";

export function PlansGuide() {
  const [light, toggle] = useState(false);
  const [selected, select] = useState("");
  return (
    <main
      data-lilyco-theme="moji"
      data-mode={light ? "light" : "dark"}
      style={{ minHeight: "100dvh", padding: "12px 16px max(36px, env(safe-area-inset-bottom))" }}
    >
      <div style={{ margin: "auto", maxWidth: 864 }}>
        <header className="flex min-h-16 flex-wrap items-center justify-between gap-2">
          <a
            href="?guide=moji"
            className="inline-flex min-h-12 items-center px-2 text-sm font-medium"
          >
            ← 墨页设计指南
          </a>
          <button
            type="button"
            className="inline-flex min-h-12 items-center rounded-full border px-4 text-sm font-medium cursor-pointer"
            onClick={() => toggle(!light)}
          >
            {light ? "深色" : "浅色"}预览
          </button>
        </header>
        <h1 className="mt-6 sm:mt-10 text-[22px] leading-7 sm:text-[28px] sm:leading-9 font-semibold">套餐档位卡片</h1>
        <p className="mt-2 mb-6 text-sm leading-5">
          比较同一产品时，统一价格单位与权益顺序。以下为示例数据，操作不会下单。
        </p>
        <PlanTierGrid>
          {["Go", "Plus", "Pro"].map((name, i) => (
            <PlanTierCard
              key={name}
              title={name}
              badge={i === 1 ? "推荐" : undefined}
              featured={i === 1}
              price={["¥30", "¥100", "¥200"][i]}
              period="/ 30 天"
              features={[
                "流量额度 " + [220, 800, 1800][i] + " GB",
                "支持多设备",
              ]}
              action={
                <button type="button" onClick={() => select(name)}>
                  选择 {name}
                </button>
              }
            />
          ))}
        </PlanTierGrid>
        <p role="status" className="my-5">
          {selected
            ? "已选择 " + selected + " · 仅供演示"
            : "点击任意档位测试选择反馈"}
        </p>
        <h2 className="text-lg font-semibold">积分兑换</h2>
        <p className="mt-2 mb-5 text-sm">
          单档产品单独分组，直接显示可用积分类型。
        </p>
        <PlanTierGrid>
          <PlanTierCard
            title="示例会员"
            badge="月卡"
            price="99"
            period="积分 / 30 天"
            features={["批量导出", "仅限原有会员积分"]}
            action={
              <button onClick={() => select("示例会员")}>模拟兑换</button>
            }
          />
        </PlanTierGrid>
        <h2 className="mt-8 text-lg font-semibold">引入示例</h2>
        <pre className="mt-3 overflow-x-auto rounded-xl bg-[var(--moji-inset)] p-4 text-sm">{`import { PlanTierCard, PlanTierGrid } from "@lyco-team/lilyco-ui/plans";
import "@lyco-team/lilyco-ui/styles.css";
import "@lyco-team/lilyco-ui/plans.css";

export function Plans() {
  return <section data-lilyco-theme="moji">
    <PlanTierGrid>
      <PlanTierCard title="Go" price="¥30" period="/ 30 天"
        features={["流量额度 220 GB"]}
        action={<a href="#/vpn/plans">查看套餐</a>} />
    </PlanTierGrid>
  </section>;
}`}</pre>
      </div>
    </main>
  );
}
