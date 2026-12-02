"use client";

import { useEffect, useMemo, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartBarMultiple } from "@/components/bar-chart-multiple";
import { ChartSettings } from "@/components/chart-settings";
import { getWithTTL, setWithTTL } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function Home() {
  type ModelData = { model: string; input: number; output: number }
  const chartData: ModelData[] = useMemo(() => ([
    // ---- OpenAI (from the standard table you supplied / OpenAI docs) ----
  { model: "gpt-5.4", input: 2.5, output: 15.0 },
  { model: "gpt-5.4-mini", input: 0.75, output: 4.5 },
  { model: "gpt-5.4-nano", input: 0.2, output: 1.25 },
  { model: "gpt-5.4-pro", input: 30.0, output: 180.0 },
  { model: "gpt-5.3-chat-latest", input: 1.75, output: 14.0 },
  { model: "gpt-5.3-codex", input: 1.75, output: 14.0 },
  { model: "gpt-5", input: 1.25, output: 10.0 },
  { model: "gpt-5-mini", input: 0.25, output: 2.0 },
  { model: "gpt-5-nano", input: 0.05, output: 0.4 },
  { model: "gpt-5-chat-latest", input: 1.25, output: 10.0 },
  { model: "gpt-5-codex", input: 1.25, output: 10.0 },
  { model: "gpt-4.1", input: 2.0, output: 8.0 },
  { model: "gpt-4.1-mini", input: 0.4, output: 1.6 },
  { model: "gpt-4.1-nano", input: 0.1, output: 0.4 },
  { model: "gpt-4o", input: 2.5, output: 10.0 },
  { model: "gpt-4o-2024-05-13", input: 5.0, output: 15.0 },
  { model: "gpt-4o-mini", input: 0.15, output: 0.6 },
  { model: "gpt-realtime", input: 4.0, output: 16.0 },
  { model: "gpt-realtime-1.5", input: 4.0, output: 16.0 },
  { model: "gpt-realtime-mini", input: 0.6, output: 2.4 },
  { model: "gpt-4o-realtime-preview", input: 5.0, output: 20.0 },
  { model: "gpt-4o-mini-realtime-preview", input: 0.6, output: 2.4 },
  { model: "gpt-audio", input: 2.5, output: 10.0 },
  { model: "gpt-4o-audio-preview", input: 2.5, output: 10.0 },
  { model: "gpt-4o-mini-audio-preview", input: 0.15, output: 0.6 },
  { model: "o1", input: 15.0, output: 60.0 },
  { model: "o1-pro", input: 150.0, output: 600.0 },
  { model: "o3-pro", input: 20.0, output: 80.0 },
  { model: "o3", input: 2.0, output: 8.0 },
  { model: "o3-deep-research", input: 10.0, output: 40.0 },
  { model: "o4-mini", input: 1.1, output: 4.4 },
  { model: "o4-mini-deep-research", input: 2.0, output: 8.0 },
  { model: "o3-mini", input: 1.1, output: 4.4 },
  { model: "o1-mini", input: 1.1, output: 4.4 },
  { model: "codex-mini-latest", input: 1.5, output: 6.0 },
  { model: "gpt-4o-mini-search-preview", input: 0.15, output: 0.6 },
  { model: "gpt-4o-search-preview", input: 2.5, output: 10.0 },
  { model: "computer-use-preview", input: 3.0, output: 12.0 },
  { model: "gpt-image-1", input: 5.0, output: 0.0 },
  { model: "gpt-image-1.5", input: 5.0, output: 10.0 },
  { model: "gpt-image-1-mini", input: 2.0, output: 0.0 },
  { model: "gpt-4.5-preview", input: 75.0, output: 150.0 },
  { model: "o3-mini-high", input: 1.1, output: 4.4 },

  // ---- Anthropic (official page: Anthropic pricing) ----
  { model: "claude-opus-4.6", input: 5.0, output: 25.0 },
  { model: "claude-sonnet-4.6", input: 3.0, output: 15.0 },
  { model: "claude-haiku-4.5", input: 1.0, output: 5.0 },
  { model: "claude-opus-4.1", input: 15.0, output: 75.0 },
  { model: "claude-opus-4", input: 15.0, output: 75.0 },
  { model: "claude-sonnet-4", input: 3.0, output: 15.0 },
  { model: "claude-sonnet-3.7", input: 3.0, output: 15.0 },
  { model: "claude-haiku-3.5", input: 0.8, output: 4.0 },
  { model: "claude-haiku-3", input: 0.25, output: 1.25 },
  { model: "claude-sonnet-3.5", input: 3.0, output: 15.0 },
  { model: "claude-opus-3", input: 15.0, output: 75.0 },

  // ---- Google Gemini (Gemini Developer API pricing) ----
  // Note: Gemini uses tiering for very large inputs; below I include the base / <= threshold rates.
  { model: "google-gemini-2.5-pro (<=200K input)", input: 1.25, output: 10.0 },
  { model: "google-gemini-2.5-pro (>200K input)", input: 2.5, output: 15.0 },
  { model: "google-gemini-2.5-flash", input: 0.3, output: 2.5 },
  { model: "google-gemini-2.5-flash-lite", input: 0.1, output: 0.4 },
  { model: "google-gemini-2.0-flash", input: 0.1, output: 0.4 },
  { model: "google-gemini-2.0-flash-lite", input: 0.075, output: 0.3 },
  { model: "google-gemini-1.5-flash (<=128K input)", input: 0.075, output: 0.3 },
  { model: "google-gemini-1.5-flash (>128K input)", input: 0.15, output: 0.6 },
  { model: "google-gemini-1.5-flash-8b (<=128K input)", input: 0.0375, output: 0.15 },
  { model: "google-gemini-1.5-flash-8b (>128K input)", input: 0.075, output: 0.3 },
  { model: "google-gemini-1.5-pro (<=128K input)", input: 1.25, output: 5.0 },
  { model: "google-gemini-1.5-pro (>128K input)", input: 2.5, output: 10.0 },
  { model: "google-gemini-2.0-pro-exp", input: 1.5, output: 8.0 },


  // ---- xAI / Grok (reported API pricing for Grok 4 variants) ----
  // Two SKUs / tiered rates — I include both common tiers so you can choose which to use.
  { model: "grok-4.20-0309-reasoning", input: 2.00, output: 6.00 },
  { model: "grok-4.20-0309-non-reasoning", input: 2.00, output: 6.00 },
  { model: "grok-4.20-multi-agent-0309", input: 2.00, output: 6.00 },
  { model: "grok-4-1-fast-reasoning", input: 0.20, output: 0.50 },
  { model: "grok-4-1-fast-non-reasoning", input: 0.20, output: 0.50 },
  { model: "grok-4-fast (input <128K)", input: 0.20, output: 0.50 },
  { model: "grok-4-fast (input >=128K)", input: 0.40, output: 1.00 },
  { model: "grok-4-070", input: 3.00, output: 15.00 },
  { model: "grok-code-fast-1", input: 0.20, output: 1.50 },
  { model: "grok-code", input: 1.50, output: 7.50 },
  { model: "grok-3-mini", input: 0.30, output: 0.50 },
  { model: "grok-3", input: 3.00, output: 15.00 },
  { model: "grok-2-version-1212", input: 2.00, output: 10.00 },
  { model: "grok-2-vision-1212", input: 2.50, output: 12.50 },

  // ---- OpenRouter (official page: OpenRouter pricing) ----
  // ---- DeepSeek (official page: DeepSeek OpenRouter pricing) ----
  { model: "deepseek-chat (v3.2)", input: 0.28, output: 0.42 },
  { model: "deepseek-reasoner (v3.2)", input: 0.28, output: 0.42 },
  { model: "deepseek-v3.1-terminus", input: 0.27, output: 1.0 },
  { model: "deepseek-v3.1", input: 0.25, output: 1.0 },
  { model: "deepseek-r1-0528", input: 0.40, output: 1.75 },
  { model: "deepseek-chat-v3-0324", input: 0.25, output: 1.0 },
  { model: "deepseek-r1", input: 0.40, output: 2.0 },
  { model: "deepseek-v3", input: 0.25, output: 1.0 },
  { model: "deepseek-r1-0528-qwen3-8b", input: 0.01, output: 0.05 },
  { model: "deepseek-r1-distill-qwen-32b", input: 0.27, output: 0.27 },
  { model: "deepseek-r1-distill-qwen-14b", input: 0.15, output: 0.15 },
  { model: "deepseek-r1-distill-llama-70b", input: 0.03, output: 0.13 },
  { model: "deepseek-r1-distill-llama-8b", input: 0.04, output: 0.04 },
  { model: "deepseek-v2.5", input: 0.14, output: 0.28 },
  { model: "deepseek-coder-v2", input: 0.14, output: 0.28 },

  // ---- MiniMax ----
  { model: "minimax-m1", input: 0.60, output: 2.40 },
  { model: "minimax-text-01", input: 0.20, output: 1.00 },
  { model: "minimax-m1-thinking", input: 0.80, output: 3.20 },
  { model: "minimax-abab6.5s-chat", input: 0.12, output: 0.48 },

  // ---- z.ai ----
  { model: "zai-glm-4.5", input: 0.60, output: 2.20 },
  { model: "zai-glm-4.5-air", input: 0.20, output: 0.80 },
  { model: "zai-glm-4-plus", input: 0.50, output: 2.00 },
  { model: "zai-glm-4-air", input: 0.15, output: 0.60 },

  // ---- Moonshot AI ----
  { model: "moonshot-kimi-k2", input: 0.60, output: 2.50 },
  { model: "moonshot-kimi-latest", input: 0.30, output: 1.20 },
  { model: "moonshot-kimi-k1.5", input: 0.20, output: 0.80 },
  { model: "moonshot-kimi-8k", input: 0.12, output: 0.48 },

  // ---- Qwen (official page: Qwen OpenRouter pricing) ----
  { model: "qwen3-coder-flash", input: 0.30, output: 1.50 },
  { model: "qwen3-coder-plus", input: 1.00, output: 5.00 },
  { model: "qwen3-next-80b-a3b-thinking", input: 0.10, output: 0.80 },
  { model: "qwen-plus-2025-07-28:thinking", input: 0.40, output: 4.00 },
  { model: "qwen3-max", input: 1.20, output: 6.00 },
  { model: "qwen3-30b-a3b-thinking-2507", input: 0.08, output: 0.29 },
  { model: "qwen3-235b-a22b-thinking-2507", input: 0.10, output: 0.39 },
  { model: "qwen3-coder-480b-a35b", input: 0.22, output: 0.95 },
  { model: "qwen3-235b-a22b", input: 0.18, output: 0.54 },
  { model: "qwen3-30b-a3b", input: 0.06, output: 0.22 },
  { model: "qwen3-14b", input: 0.04, output: 0.14 },
  { model: "qwen2.5-72b-instruct", input: 0.35, output: 0.40 },
  { model: "qwen2.5-coder-32b-instruct", input: 0.20, output: 0.20 },

  // ---- Xiaomi ----
  { model: "xiaomi-mimo-7b-instruct", input: 0.10, output: 0.30 },
  { model: "xiaomi-mimo-13b-instruct", input: 0.20, output: 0.60 },
  { model: "xiaomi-mimo-34b-instruct", input: 0.45, output: 1.20 },

  // ---- Llama (official page: Meta OpenRouter pricing) ----
  { model: "meta-llama-4-maverick", input: 0.15, output: 0.6 },
  { model: "meta-llama-4-scout", input: 0.08, output: 0.3 },
  { model: "llama-guard-4-12b", input: 0.18, output: 0.18 },
  { model: "llama-4-maverick", input: 0.15, output: 0.6 },
  { model: "llama-4-scout", input: 0.08, output: 0.3 },
  { model: "llama-guard-3-8b", input: 0.02, output: 0.06 },
  { model: "llama-3.3-70b-instruct", input: 0.04, output: 0.12 },
  { model: "llama-3.2-3b-instruct", input: 0.02, output: 0.02 },
  { model: "llama-3.2-1b-instruct", input: 0.005, output: 0.01 },
  { model: "llama-3.2-90b-vision-instruct", input: 0.35, output: 0.4 },
  { model: "llama-3.2-11b-vision-instruct", input: 0.049, output: 0.049 },
  { model: "llama-3.1-8b-instruct", input: 0.02, output: 0.03 },
  { model: "llama-3.1-70b-instruct", input: 0.30, output: 0.40 },
  { model: "llama-3.1-405b-instruct", input: 2.50, output: 3.50 },

  // ---- Mistral ----
  { model: "mistral-large", input: 2.00, output: 6.00 },
  { model: "mistral-medium", input: 0.40, output: 2.00 },
  { model: "mistral-small", input: 0.20, output: 0.60 },
  { model: "ministral-8b", input: 0.10, output: 0.10 },
  { model: "mistral-nemo", input: 0.15, output: 0.30 },
  { model: "codestral-latest", input: 0.30, output: 0.90 },
  { model: "pixtral-large", input: 2.00, output: 6.00 }
  ]), []);
  type Settings = {
    priceRange: "all" | "low" | "mid" | "high"
    display: "both" | "input" | "output"
    models: string[]
  }

  // Prefer specific default model selection(s) on first visit
  const defaultModels = useMemo(() => {
    // Put any number of preferred model names here
    const preferred: string[] = [
      "gpt-5.4",
      "gpt-5.4-mini",
      "gpt-5.4-nano",
      "gpt-5.4-pro",
      "gpt-5.3-chat-latest",
      "gpt-5.3-codex",
      "gpt-5",
      "gpt-5-mini",
      "gpt-5-nano",
      "gpt-4.1",
      "gpt-4o",
      "gpt-4.5-preview",
      "o3-pro",
      "o4-mini",
      "claude-opus-4.6",
      "claude-sonnet-4.6",
      "claude-haiku-4.5",
      "claude-sonnet-4",
      "claude-opus-3",
      "google-gemini-2.5-pro (<=200K input)",
      "google-gemini-2.5-flash",
      "google-gemini-2.0-pro-exp",
      "grok-4.20-0309-reasoning",
      "grok-4-1-fast-reasoning",
      "grok-4-fast (input <128K)",
      "grok-4-070",
      "grok-code",
      "deepseek-chat (v3.2)",
      "deepseek-reasoner (v3.2)",
      "deepseek-v3.1-terminus",
      "deepseek-v3.1",
      "deepseek-r1-0528",
      "deepseek-v3",
      "minimax-m1",
      "minimax-m1-thinking",
      "zai-glm-4.5",
      "zai-glm-4-plus",
      "moonshot-kimi-k2",
      "moonshot-kimi-k1.5",
      "qwen3-coder-flash",
      "qwen3-max",
      "qwen2.5-72b-instruct",
      "xiaomi-mimo-34b-instruct",
      "meta-llama-4-maverick",
      "llama-3.1-70b-instruct",
      "mistral-large",
      "codestral-latest",
    ]
    const availablePreferred = preferred.filter(name => chartData.some(d => d.model === name))
    return availablePreferred.length > 0 ? availablePreferred : chartData.map(d => d.model)
  }, [chartData])

  const [chartSettings, setChartSettings] = useState<Settings>(() => {
    const saved = getWithTTL<Settings>("ai-pricing-chart:settings")
    return saved ?? {
      priceRange: "all",
      display: "both",
      models: defaultModels,
    }
  });

  const [mobileOpen, setMobileOpen] = useState(false);

  // Keep saved settings in sync with TTL (24h)
  useEffect(() => {
    setWithTTL<Settings>("ai-pricing-chart:settings", chartSettings, 60 * 60 * 1000)
  }, [chartSettings])
  return (
    <div className="min-h-screen bg-background">
      <div className="flex justify-end p-4">
        <ThemeToggle />
      </div>
      <Card className="max-w-[100rem] mx-auto w-full">
        <CardHeader>
          <CardTitle className="text-xl sm:text-2xl">AI Pricing Chart</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col lg:flex-row items-start gap-4">
          <div className="flex-1 min-w-0 w-full">
            <ChartBarMultiple data={chartData} settings={chartSettings} /> {/* ChartContainer already has h-[360px] */}
          </div>
          <div className="w-full lg:w-72 shrink-0 hidden lg:block">
            <ChartSettings data={chartData} settings={chartSettings} setSettings={setChartSettings} />
          </div>
        </CardContent>
      </Card>

      {/* Mobile Settings Button */}
      <div className="sm:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
        <Button
          onClick={() => setMobileOpen(true)}
          className="px-6 py-5 shadow-lg"
          aria-label="Open settings"
        >
          Settings
        </Button>
      </div>

      {/* Mobile Settings Overlay */}
      {mobileOpen && (
        <div
          className="sm:hidden fixed inset-0 z-50"
          aria-modal="true"
          role="dialog"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          {/* Bottom sheet */}
          <div className="absolute inset-x-0 bottom-0 max-h-[90vh]">
            <div className="mx-auto w-full max-w-[100rem] p-3 pb-6">
              <div className="relative">
                {/* Close button */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close settings"
                  >
                    Close
                  </Button>
                </div>
                <div className="rounded-t-xl border bg-background shadow-xl overflow-hidden">
                  <div className="p-3">
                    <ChartSettings
                      data={chartData}
                      settings={chartSettings}
                      setSettings={setChartSettings}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
