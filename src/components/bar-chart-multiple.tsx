"use client"

import { useMemo} from "react"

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
import { quartiles } from "@/lib/quartiles"

export const description = "AI model pricing (Input vs Output)"
type ModelData = {
  model: string;
  input: number;
  output: number;
}
type ModelDataState = {
  model: string;
  input: number;
  output: number;
}
type ChartSettings = {
  priceRange: "all" | "low" | "mid" | "high";
  display: "both" | "input" | "output";
  models: string[];
}

type ChartBarMultipleProps = {
  data: ModelData[];
  settings: ChartSettings;
}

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

export function ChartBarMultiple(props: ChartBarMultipleProps) {
  // Derive filtered data with both keys always present (default to 0).
  const chartData = useMemo<ModelDataState[]>(() => {
    let filtered = props.data.filter((d) =>
      props.settings.models.includes(d.model)
    )
    if (props.settings.priceRange === "low") {
      filtered = filtered.filter((d) => d.input + d.output < quartiles(filtered.map((d) => d.input + d.output)).q1)
    } else if (props.settings.priceRange === "mid") {
      filtered = filtered.filter((d) => d.input + d.output >= quartiles(filtered.map((d) => d.input + d.output)).q1 && d.input + d.output <= quartiles(filtered.map((d) => d.input + d.output)).q3)
    } else if (props.settings.priceRange === "high") {
      filtered = filtered.filter((d) => d.input + d.output > quartiles(filtered.map((d) => d.input + d.output)).q3)
    }

    // If display is limited, we still keep both keys but zero out the hidden one.
    const showInput = props.settings.display === "both" || props.settings.display === "input"
    const showOutput = props.settings.display === "both" || props.settings.display === "output"

    return filtered.map((d) => ({
      model: d.model,
      input: showInput ? d.input : 0,
      output: showOutput ? d.output : 0,
    }))
  }, [props.data, props.settings.models, props.settings.display, props.settings.priceRange])

  const showInput = props.settings.display === "both" || props.settings.display === "input"
  const showOutput = props.settings.display === "both" || props.settings.display === "output"

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg sm:text-xl">AI Models - Input vs Output</CardTitle>
        <CardDescription className="text-xs sm:text-sm">Pricing data (per 1M tokens)</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="h-[420px] sm:h-[520px] lg:h-[640px]"
        >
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
            <ChartLegend
              verticalAlign="bottom"
              align="center"
              className="my-4 py-4 sm:my-6 sm:py-6 lg:my-8 lg:py-8"
              content={<ChartLegendContent />}
            />

            {/* Always mount both Bars so layout (# series, widths) stays stable.
                Use hide to visually hide the series while keeping it mounted so
                Recharts can animate values smoothly. */}
            <Bar
              dataKey="input"
              fill="var(--color-input)"
              radius={4}
              hide={!showInput}
              isAnimationActive
              animationDuration={400}
            />
            <Bar
              dataKey="output"
              fill="var(--color-output)"
              radius={4}
              hide={!showOutput}
              isAnimationActive
              animationDuration={400}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm" />
    </Card>
  )
}
