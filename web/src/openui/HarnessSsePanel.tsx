"use client";

import React, { useCallback, useRef, useState } from "react";
import {
  Activity,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Cpu,
  Database,
  Loader2,
  Sparkles,
  User,
  Wrench,
  XCircle,
} from "lucide-react";

export type HarnessToolStatus = "running" | "ok" | "error";

export interface HarnessToolCallItem {
  id: string;
  tool: string;
  provider?: string;
  action: string;
  status: HarnessToolStatus;
  durationMs?: number;
  outputPreview?: string;
  fields?: Array<{ label: string; value: string }>;
}

export interface HarnessHumanUsage {
  chars: number;
  tokens: number;
  composeMs: number;
  tokensPerSec: number;
  charsPerMin?: number;
  replyLatencyMs?: number;
}

export interface HarnessTurnUsage {
  engine?: string;
  model?: string;
  tokensPerSec?: number;
  ttftMs?: number;
  elapsedMs?: number;
  inputTokens?: number;
  outputTokens?: number;
  totalTokens?: number;
  cacheHitPercent?: number;
  reasoningTokens?: number;
  human?: HarnessHumanUsage;
}

export interface HarnessTurnUsagePanelProps {
  usage: HarnessTurnUsage;
  streaming?: boolean;
  className?: string;
}

function formatCompactTokens(n?: number): string {
  if (n === undefined || Number.isNaN(n)) return "—";
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return `${Math.round(n)}`;
}

/**
 * DeepSeek Harness `TurnUsagePanel` re-crafted in Lilyco Moji editorial style.
 * Displays compact `tok/s · TTFT · tokens · model` telemetry pill with click-open
 * structured `<dl>` accounting breakdown.
 */
export const HarnessTurnUsagePanel: React.FC<HarnessTurnUsagePanelProps> = ({
  usage,
  streaming = false,
  className = "",
}) => {
  const [open, setOpen] = useState(false);

  const tokSec =
    usage.tokensPerSec !== undefined && usage.tokensPerSec > 0
      ? `${usage.tokensPerSec.toFixed(1)} tok/s`
      : streaming
        ? "streaming..."
        : "—";

  const totalTok =
    usage.totalTokens ??
    (usage.inputTokens !== undefined || usage.outputTokens !== undefined
      ? (usage.inputTokens ?? 0) + (usage.outputTokens ?? 0)
      : undefined);

  const elapsedStr =
    usage.elapsedMs !== undefined ? `${(usage.elapsedMs / 1000).toFixed(2)}s` : "—";

  const ttftStr =
    usage.ttftMs !== undefined ? `${Math.round(usage.ttftMs)}ms` : "—";

  const route = [usage.engine, usage.model].filter(Boolean).join(" / ");
  const human = usage.human;
  const humanTokSec =
    human && human.tokensPerSec > 0 ? `${human.tokensPerSec.toFixed(1)} tok/s` : null;
  const humanComposeStr =
    human !== undefined ? `${(human.composeMs / 1000).toFixed(1)}s` : null;

  return (
    <div className={`relative inline-block text-xs ${className}`}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex min-h-11 sm:min-h-8 max-w-full flex-wrap items-center gap-2 rounded-full border border-[var(--moji-line,#e4e4e7)] bg-[var(--moji-inset,#f4f4f5)] px-3.5 py-1.5 font-mono text-xs leading-4 text-[var(--moji-muted,#52525b)] transition hover:border-[var(--moji-text,#18181b)] hover:text-[var(--moji-text,#18181b)]"
      >
        {human && humanTokSec && (
          <>
            <span className="inline-flex items-center gap-1 font-semibold text-sky-600 tabular-nums dark:text-sky-400">
              <User className="h-3 w-3" />
              {humanTokSec} · {humanComposeStr}
            </span>
            <span className="opacity-40">⇄</span>
          </>
        )}
        <span className="inline-flex items-center gap-1 font-semibold text-[var(--moji-text,#18181b)] tabular-nums">
          <Activity className="h-3 w-3 text-emerald-500" />
          {tokSec}
        </span>
        <span className="opacity-40">·</span>
        <span className="inline-flex items-center gap-1 tabular-nums">
          <Clock className="h-3 w-3" />
          TTFT {ttftStr}
        </span>
        <span className="opacity-40">·</span>
        <span className="inline-flex items-center gap-1 tabular-nums">
          <Database className="h-3 w-3" />
          {formatCompactTokens(totalTok)} tok
        </span>
        {route && (
          <>
            <span className="opacity-40">·</span>
            <span className="inline-flex items-center gap-1">
              <Cpu className="h-3 w-3" />
              {route}
            </span>
          </>
        )}
        {open ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
      </button>

      {open && (
        <div
          role="region"
          aria-label="Turn Usage Accounting"
          className="mt-2 w-full max-w-full sm:min-w-[290px] sm:max-w-md rounded-2xl border border-[var(--moji-line,#e4e4e7)] bg-[var(--moji-canvas,#ffffff)] p-4 shadow-sm"
        >
          <div className="flex items-center justify-between border-b border-[var(--moji-line,#e4e4e7)] pb-2 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 text-[var(--moji-text,#18181b)]">
              <Database className="h-3.5 w-3.5 text-[var(--moji-muted,#71717a)]" />
              Turn Telemetry &amp; Token Accounting
            </span>
            <span className="font-mono text-[var(--moji-text,#18181b)] tabular-nums">
              {formatCompactTokens(totalTok)} tok
            </span>
          </div>

          <dl className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-1.5 font-mono text-xs tabular-nums">
            {route && (
              <>
                <dt className="text-[var(--moji-muted,#71717a)]">Model Route</dt>
                <dd className="truncate text-right text-[var(--moji-text,#18181b)]">{route}</dd>
              </>
            )}
            <dt className="text-[var(--moji-muted,#71717a)]">Decode Speed</dt>
            <dd className="text-right font-semibold text-emerald-500">{tokSec}</dd>

            <dt className="text-[var(--moji-muted,#71717a)]">TTFT / Elapsed</dt>
            <dd className="text-right text-[var(--moji-text,#18181b)]">
              {ttftStr} / {elapsedStr}
            </dd>

            {human && (
              <>
                <dt className="text-sky-600 dark:text-sky-400">Human Speed</dt>
                <dd className="text-right font-semibold text-sky-600 dark:text-sky-400">
                  {human.tokensPerSec.toFixed(1)} tok/s ({human.chars} 字 /{" "}
                  {(human.composeMs / 1000).toFixed(1)}s)
                </dd>
                {human.replyLatencyMs !== undefined && (
                  <>
                    <dt className="text-[var(--moji-muted,#71717a)]">Human Think / Reply</dt>
                    <dd className="text-right text-[var(--moji-text,#18181b)]">
                      {(human.replyLatencyMs / 1000).toFixed(1)}s
                    </dd>
                  </>
                )}
              </>
            )}

            {usage.inputTokens !== undefined && (
              <>
                <dt className="text-[var(--moji-muted,#71717a)]">Input Tokens</dt>
                <dd className="text-right text-[var(--moji-text,#18181b)]">
                  {usage.inputTokens.toLocaleString()}
                </dd>
              </>
            )}
            {usage.outputTokens !== undefined && (
              <>
                <dt className="text-[var(--moji-muted,#71717a)]">Output Tokens</dt>
                <dd className="text-right text-[var(--moji-text,#18181b)]">
                  {usage.outputTokens.toLocaleString()}
                </dd>
              </>
            )}
            {usage.cacheHitPercent !== undefined && (
              <>
                <dt className="text-[var(--moji-muted,#71717a)]">KV Cache Hit</dt>
                <dd className="text-right text-[var(--moji-text,#18181b)]">
                  {usage.cacheHitPercent.toFixed(1)}%
                </dd>
              </>
            )}
            {usage.reasoningTokens !== undefined && (
              <>
                <dt className="text-[var(--moji-muted,#71717a)]">Reasoning Tokens</dt>
                <dd className="text-right text-[var(--moji-text,#18181b)]">
                  {usage.reasoningTokens.toLocaleString()}
                </dd>
              </>
            )}
          </dl>
        </div>
      )}
    </div>
  );
};

export interface HarnessToolCallTreeProps {
  items: HarnessToolCallItem[];
  defaultExpanded?: boolean;
  className?: string;
}

/**
 * DeepSeek Harness `ToolCallTree` + `ToolRow` + `ToolDetails` re-crafted for Lilyco-UI.
 * Displays historical and live-running tool calls with latency, status badges,
 * and collapsible structured details + output preview.
 */
export const HarnessToolCallTree: React.FC<HarnessToolCallTreeProps> = ({
  items,
  defaultExpanded = false,
  className = "",
}) => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() => {
    if (!defaultExpanded) return {};
    const init: Record<string, boolean> = {};
    for (const it of items) init[it.id] = true;
    return init;
  });

  if (items.length === 0) return null;

  const toggle = (id: string) =>
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className={`space-y-1.5 ${className}`}>
      <div className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--moji-muted,#71717a)]">
        <Wrench className="h-3 w-3" />
        <span>Tool Calls ({items.length})</span>
      </div>
      <div className="space-y-1.5 border-l border-[var(--moji-line,#e4e4e7)] pl-3">
        {items.map((item) => {
          const isOpen = Boolean(expandedIds[item.id]);
          return (
            <div
              key={item.id}
              className="rounded-xl border border-[var(--moji-line,#e4e4e7)] bg-[var(--moji-inset,#f4f4f5)] text-xs transition"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggle(item.id)}
                className="flex min-h-12 sm:min-h-10 w-full flex-wrap items-center justify-between gap-2 px-3 py-2 text-left"
              >
                <div className="flex min-w-0 flex-wrap items-center gap-2">
                  {item.status === "running" ? (
                    <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-amber-500" />
                  ) : item.status === "ok" ? (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  ) : (
                    <XCircle className="h-3.5 w-3.5 shrink-0 text-rose-500" />
                  )}
                  <span className="font-mono font-semibold text-[var(--moji-text,#18181b)]">
                    {item.tool}
                  </span>
                  {item.provider && (
                    <span className="rounded-full bg-[var(--moji-control,#e4e4e7)] px-2 py-0.5 font-mono text-[11px] leading-4 text-[var(--moji-muted,#52525b)]">
                      {item.provider}
                    </span>
                  )}
                  <span className="truncate font-mono text-xs text-[var(--moji-muted,#71717a)]">
                    {item.action}
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] leading-4 text-[var(--moji-muted,#71717a)] tabular-nums">
                  {item.durationMs !== undefined && <span>{Math.round(item.durationMs)}ms</span>}
                  {isOpen ? (
                    <ChevronDown className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronRight className="h-3.5 w-3.5" />
                  )}
                </div>
              </button>

              {isOpen && (
                <div className="space-y-2 border-t border-[var(--moji-line,#e4e4e7)] px-3 py-2.5">
                  {item.fields && item.fields.length > 0 && (
                    <dl className="grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[11px]">
                      {item.fields.map((f) => (
                        <React.Fragment key={f.label}>
                          <dt className="text-[var(--moji-muted,#71717a)]">{f.label}</dt>
                          <dd className="truncate text-right text-[var(--moji-text,#18181b)]">
                            {f.value}
                          </dd>
                        </React.Fragment>
                      ))}
                    </dl>
                  )}
                  {item.outputPreview && (
                    <pre className="max-h-44 overflow-auto rounded-lg bg-[var(--moji-canvas,#ffffff)] p-2.5 font-mono text-[11px] leading-relaxed whitespace-pre-wrap text-[var(--moji-muted,#52525b)]">
                      {item.outputPreview}
                    </pre>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export interface HarnessSseTurnProps {
  title?: string;
  statusText?: string;
  content: string;
  streaming?: boolean;
  tools?: HarnessToolCallItem[];
  usage?: HarnessTurnUsage;
  memoryId?: number | null;
  className?: string;
}

/**
 * Full DeepSeek Harness-style SSE Streaming Turn component in Lilyco Moji style.
 * Combines live status indicator, collapsible `HarnessToolCallTree`, streaming token output,
 * and `HarnessTurnUsagePanel` telemetry bar.
 */
export const HarnessSseTurn: React.FC<HarnessSseTurnProps> = ({
  title = "Lilyco Agent Stream",
  statusText,
  content,
  streaming = false,
  tools = [],
  usage,
  memoryId,
  className = "",
}) => {
  return (
    <div
      className={`space-y-3 rounded-xl border border-[var(--moji-line,#e4e4e7)] bg-[var(--moji-canvas,#ffffff)] p-4 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 font-semibold text-[var(--moji-text,#18181b)]">
          <Sparkles
            className={`h-3.5 w-3.5 ${streaming ? "animate-pulse text-emerald-500" : "text-[var(--moji-muted,#71717a)]"}`}
          />
          <span>{title}</span>
          {streaming && statusText && (
            <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] leading-4 font-normal text-emerald-600 dark:text-emerald-400">
              {statusText}
            </span>
          )}
        </div>
        {memoryId !== undefined && memoryId !== null && (
          <span className="font-mono text-[11px] text-[var(--moji-muted,#71717a)]">
            记忆索引 #{memoryId}
          </span>
        )}
      </div>

      {tools.length > 0 && <HarnessToolCallTree items={tools} />}

      <div className="min-h-[1.5rem] text-sm leading-relaxed whitespace-pre-wrap text-[var(--moji-text,#18181b)]">
        {content}
        {streaming && (
          <span
            aria-hidden
            className="ml-0.5 inline-block h-4 w-1.5 animate-pulse rounded-xs bg-[var(--moji-text,#18181b)] align-middle"
          />
        )}
      </div>

      {usage && (
        <div className="border-t border-[var(--moji-line,#e4e4e7)] pt-2.5">
          <HarnessTurnUsagePanel usage={usage} streaming={streaming} />
        </div>
      )}
    </div>
  );
};

export interface HarnessSseEventPayload {
  type: "status" | "tool_start" | "tool_done" | "token" | "done" | "error";
  text?: string;
  delta?: string;
  tool?: string;
  provider?: string;
  action?: string;
  ok?: boolean;
  duration_ms?: number;
  output_preview?: string;
  engine?: string;
  model?: string;
  tokens_per_sec?: number;
  ttft_ms?: number;
  elapsed_ms?: number;
  input_tokens?: number;
  output_tokens?: number;
  total_tokens?: number;
  saved_memory_id?: number | null;
  message?: string;
}

export interface UseHarnessSseStreamResult {
  streaming: boolean;
  statusText: string;
  content: string;
  tools: HarnessToolCallItem[];
  usage: HarnessTurnUsage | null;
  memoryId: number | null;
  error: string | null;
  startStream: (url: string, body: Record<string, unknown>) => Promise<void>;
  abort: () => void;
}

/**
 * Reusable React hook that consumes an SSE endpoint (`text/event-stream`) emitting
 * JSON `HarnessSseEventPayload` lines and updates streaming content, tool tree,
 * and live `tok/s` + `TTFT` telemetry in real time.
 */
export function useHarnessSseStream(): UseHarnessSseStreamResult {
  const [streaming, setStreaming] = useState(false);
  const [statusText, setStatusText] = useState("");
  const [content, setContent] = useState("");
  const [tools, setTools] = useState<HarnessToolCallItem[]>([]);
  const [usage, setUsage] = useState<HarnessTurnUsage | null>(null);
  const [memoryId, setMemoryId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const abort = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setStreaming(false);
  }, []);

  const startStream = useCallback(async (url: string, body: Record<string, unknown>) => {
    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;

    setStreaming(true);
    setStatusText("连接端侧推理引擎...");
    setContent("");
    setTools([]);
    setUsage(null);
    setMemoryId(null);
    setError(null);

    const startedAt = performance.now();
    let firstTokenAt: number | null = null;
    let approxTokens = 0;

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "text/event-stream" },
        body: JSON.stringify(body),
        signal: ctrl.signal,
      });
      if (!res.ok || !res.body) {
        const txt = await res.text().catch(() => "");
        throw new Error(txt || `HTTP ${res.status}`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        const frames = buf.split("\n\n");
        buf = frames.pop() ?? "";

        for (const frame of frames) {
          for (const line of frame.split("\n")) {
            const trimmed = line.trim();
            if (!trimmed.startsWith("data:")) continue;
            const jsonStr = trimmed.slice(5).trim();
            if (!jsonStr || jsonStr === "[DONE]") continue;
            let ev: HarnessSseEventPayload;
            try {
              ev = JSON.parse(jsonStr) as HarnessSseEventPayload;
            } catch {
              continue;
            }

            if (ev.type === "status") {
              setStatusText(ev.text ?? "处理中...");
              if (ev.engine || ev.model) {
                setUsage((prev) => ({
                  ...prev,
                  engine: ev.engine ?? prev?.engine,
                  model: ev.model ?? prev?.model,
                }));
              }
            } else if (ev.type === "tool_start" && ev.tool) {
              setStatusText(`调用工具 ${ev.tool}...`);
              const id = `${ev.tool}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
              setTools((prev) => [
                ...prev,
                {
                  id,
                  tool: ev.tool ?? "tool",
                  provider: ev.provider,
                  action: ev.action ?? "",
                  status: "running",
                },
              ]);
            } else if (ev.type === "tool_done" && ev.tool) {
              setTools((prev) => {
                const idx = [...prev]
                  .reverse()
                  .findIndex((t) => t.tool === ev.tool && t.status === "running");
                if (idx === -1) {
                  return [
                    ...prev,
                    {
                      id: `${ev.tool}-${Date.now()}`,
                      tool: ev.tool ?? "tool",
                      provider: ev.provider,
                      action: ev.action ?? "",
                      status: ev.ok ? "ok" : "error",
                      durationMs: ev.duration_ms,
                      outputPreview: ev.output_preview,
                    },
                  ];
                }
                const realIdx = prev.length - 1 - idx;
                const next = [...prev];
                next[realIdx] = {
                  ...next[realIdx],
                  action: ev.action ?? next[realIdx].action,
                  status: ev.ok ? "ok" : "error",
                  durationMs: ev.duration_ms,
                  outputPreview: ev.output_preview,
                };
                return next;
              });
            } else if (ev.type === "token" && ev.delta) {
              if (firstTokenAt === null) {
                firstTokenAt = performance.now();
              }
              approxTokens += 1;
              setStatusText("流式生成中...");
              setContent((prev) => prev + ev.delta);
              const now = performance.now();
              const genSec = Math.max((now - firstTokenAt) / 1000, 0.05);
              setUsage((prev) => ({
                ...prev,
                ttftMs: ev.ttft_ms ?? (firstTokenAt !== null ? firstTokenAt - startedAt : undefined),
                elapsedMs: now - startedAt,
                outputTokens: ev.output_tokens ?? approxTokens,
                tokensPerSec: ev.tokens_per_sec ?? approxTokens / genSec,
              }));
            } else if (ev.type === "done") {
              if (ev.text) {
                setContent(ev.text);
              }
              if (ev.saved_memory_id !== undefined) {
                setMemoryId(ev.saved_memory_id);
              }
              const elapsed = ev.elapsed_ms ?? performance.now() - startedAt;
              setUsage((prev) => ({
                ...prev,
                engine: ev.engine ?? prev?.engine,
                model: ev.model ?? prev?.model,
                tokensPerSec: ev.tokens_per_sec ?? prev?.tokensPerSec,
                ttftMs: ev.ttft_ms ?? prev?.ttftMs,
                elapsedMs: elapsed,
                inputTokens: ev.input_tokens ?? prev?.inputTokens,
                outputTokens: ev.output_tokens ?? prev?.outputTokens ?? approxTokens,
                totalTokens: ev.total_tokens ?? prev?.totalTokens,
              }));
            } else if (ev.type === "error") {
              setError(ev.message ?? "流式执行失败");
            }
          }
        }
      }
    } catch (e) {
      if ((e as Error).name !== "AbortError") {
        setError(String(e));
      }
    } finally {
      setStreaming(false);
    }
  }, []);

  return {
    streaming,
    statusText,
    content,
    tools,
    usage,
    memoryId,
    error,
    startStream,
    abort,
  };
}
