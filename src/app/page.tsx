"use client";

import { useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartBarMultiple } from "@/components/bar-chart-multiple";
import { ChartSettings } from "@/components/chart-settings";

export default function Home() {
  const chartData = [
    { model: "GPT-4o", input: 500, output: 1500 },
    { model: "GPT-4o mini", input: 30, output: 60 },
    { model: "Claude 3.5 Sonnet", input: 300, output: 1500 },
    { model: "Llama 3.1 70B", input: 150, output: 750 },
    { model: "Gemini 1.5 Pro", input: 300, output: 900 },
  ];
  const [chartSettings, setChartSettings] = useState({
    priceRange: "all" as "all" | "low" | "mid" | "high",
    display: "both" as "both" | "input" | "output",
    models: chartData.map((data) => data.model) as string[],
  });
  return (
    <div className="min-h-screen bg-background">
      <div className="flex justify-end p-4">
        <ThemeToggle />
      </div>
      <Card className="max-w-7xl mx-auto w-full">
        <CardHeader>
          <CardTitle>AI Pricing Chart</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col lg:flex-row items-start gap-4">
          <div className="flex-1 min-w-0">
            <ChartBarMultiple data={chartData} settings={chartSettings} /> {/* ChartContainer already has h-[360px] */}
          </div>
          <div className="w-full lg:w-72 shrink-0">
            <ChartSettings data={chartData} settings={chartSettings} setSettings={setChartSettings} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
