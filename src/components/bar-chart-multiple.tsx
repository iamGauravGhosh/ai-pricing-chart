"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

export const description = "AI model pricing (Input vs Output)"

// Dummy data for popular AI models. Values can represent pricing per 1M tokens, latency, or any metric you choose.
const chartData = [
  { model: "GPT-4o", input: 500, output: 1500 },
  { model: "GPT-4o mini", input: 30, output: 60 },
  { model: "Claude 3.5 Sonnet", input: 300, output: 1500 },
  { model: "Llama 3.1 70B", input: 150, output: 750 },
  { model: "Gemini 1.5 Pro", input: 300, output: 900 },
]

const chartConfig = {
  input: {
    label: "Input",
    color: "var(--chart-1)",
  },
  output: {
    label: "Output",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

export function ChartBarMultiple() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Models - Input vs Output</CardTitle>
        <CardDescription>Dummy pricing data (per 1M tokens)</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[360px]">
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{ top: 40, right: 12, bottom: 40, left: 12 }}
            barCategoryGap={16}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="model"
              tickLine={false}
              tickMargin={12}
              axisLine={false}
              interval={0}
              angle={-30}
              textAnchor="end"
              tickFormatter={(value) => value}
            />
            <YAxis tickLine={false} axisLine={false} />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dashed" />}
            />
            <ChartLegend verticalAlign="bottom" align="center" className="my-10" content={<ChartLegendContent />} />
            <Bar dataKey="input" fill="var(--color-input)" radius={4} />
            <Bar dataKey="output" fill="var(--color-output)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm">
      </CardFooter>
    </Card>
  )
}
