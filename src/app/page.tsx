import { ThemeToggle } from "@/components/theme-toggle";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartBarMultiple } from "@/components/bar-chart-multiple";
import { ChartSettings } from "@/components/chart-settings";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex justify-end p-4">
        <ThemeToggle />
      </div>
      <Card className="max-w-6xl mx-auto w-full">
        <CardHeader>
          <CardTitle>AI Pricing Chart</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col lg:flex-row items-start gap-4">
          <div className="flex-1 min-w-0">
            <ChartBarMultiple /> {/* ChartContainer already has h-[360px] */}
          </div>
          <div className="w-full lg:w-72 shrink-0">
            <ChartSettings />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
