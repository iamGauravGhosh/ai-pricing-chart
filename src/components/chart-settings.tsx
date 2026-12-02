"use client";

import { useMemo, useState } from "react";
import type { ChangeEvent } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "./ui/input";

type ModelData = {
  model: string;
  input: number;
  output: number;
}

type ChartSettings = {
  priceRange: "all" | "low" | "mid" | "high";
  display: "both" | "input" | "output";
  models: string[];
}

export function ChartSettings(props: {data: ModelData[], settings: ChartSettings, setSettings: (settings: ChartSettings) => void }) {
  const [modelFilter, setModelFilter] = useState("");

  const filteredModels = useMemo(() => {
    if (!modelFilter.trim()) return props.data;
    const q = modelFilter.trim().toLowerCase();
    return props.data.filter((m) => m.model.toLowerCase().includes(q));
  }, [props.data, modelFilter]);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Settings</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-3 sm:gap-4">
          <div className="flex flex-col gap-2">
            <Label className="text-xs sm:text-sm">Price Range</Label>
            <div className="flex flex-row flex-wrap gap-1">
              <Button
                variant={props.settings.priceRange === "all" ? "default" : "outline"}
                onClick={() => props.setSettings({
                  ...props.settings,
                  priceRange: "all",
                })}
                aria-label="All"
                size="sm"
                className="w-14 h-8 text-[11px] sm:text-xs font-normal"
              >
                All
              </Button>
              <Button
                variant={props.settings.priceRange === "low" ? "default" : "outline"}
                onClick={() => props.setSettings({
                  ...props.settings,
                  priceRange: "low",
                })}
                aria-label="Low"
                size="sm"
                className="w-14 h-8 text-[11px] sm:text-xs font-normal"
              >
                Low
              </Button>
              <Button
                variant={props.settings.priceRange === "mid" ? "default" : "outline"}
                onClick={() => props.setSettings({
                  ...props.settings,
                  priceRange: "mid",
                })}
                aria-label="Mid"
                size="sm"
                className="w-14 h-8 text-[11px] sm:text-xs font-normal"
              >
                Mid
              </Button>
              <Button
                variant={props.settings.priceRange === "high" ? "default" : "outline"}
                onClick={() => props.setSettings({
                  ...props.settings,
                  priceRange: "high",
                })}
                aria-label="High"
                size="sm"
                className="w-14 h-8 text-[11px] sm:text-xs font-normal"
              >
                High
              </Button>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label className="text-xs sm:text-sm">Display</Label>
            <div className="flex flex-row flex-wrap gap-1">
              <Button
                variant={props.settings.display === "both" ? "default" : "outline"}
                onClick={() => props.setSettings({
                  ...props.settings,
                  display: "both",
                })}
                aria-label="Both"
                size="sm"
                className="w-14 h-8 text-[11px] sm:text-xs font-normal"
              >
                Both
              </Button>
              <Button
                variant={props.settings.display === "input" ? "default" : "outline"}
                onClick={() => props.setSettings({
                  ...props.settings,
                  display: "input",
                })}
                aria-label="Input"
                size="sm"
                className="w-14 h-8 text-[11px] sm:text-xs font-normal"
              >
                Input
              </Button>
              <Button
                variant={props.settings.display === "output" ? "default" : "outline"}
                onClick={() => props.setSettings({
                  ...props.settings,
                  display: "output",
                })}
                aria-label="Output"
                size="sm"
                className="w-14 h-8 text-[11px] sm:text-xs font-normal"
              >
                Output
              </Button>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label className="text-xs sm:text-sm">Toggle models to display</Label>
            <Input
              value={modelFilter}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setModelFilter(e.target.value)}
              placeholder="Filter models..."
              className="h-8 text-[11px] sm:text-xs"
            />
            <div className="flex gap-2 justify-between flex-wrap">
              <Button 
                variant="outline" 
                size="sm"
                className="h-8 text-[11px] sm:text-xs"
                onClick={() => props.setSettings({ ...props.settings, models: props.data.map((model) => model.model) })}
              >
                Select All
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                className="h-8 text-[11px] sm:text-xs"
                onClick={() => props.setSettings({ ...props.settings, models: [] })}
              >
                Deselect All
              </Button>
            </div>
            <ScrollArea className="h-[18rem] sm:h-[25rem] w-full">
              <div className="space-y-2 pr-2">
                {filteredModels.map((model) => (
                  <div className="flex flex-row items-center gap-2" key={model.model}>
                    <Checkbox
                      id={model.model}
                      checked={props.settings.models.includes(model.model)}
                      onCheckedChange={(checked) => props.setSettings({ ...props.settings, models: checked ? [...props.settings.models, model.model] : props.settings.models.filter((name) => name !== model.model) })}
                    />
                    <Label htmlFor={model.model} className="text-sm cursor-pointer">{model.model}</Label>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
