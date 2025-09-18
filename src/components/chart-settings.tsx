import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export function ChartSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Chart Settings</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-2">
          <div className="flex flex-col gap-2">
            <Label>Price Range</Label>
            <ToggleGroup type="single" variant="outline" className="flex flex-row gap-2">
              <ToggleGroupItem value="1" variant="outline" className="cursor-pointer rounded-sm" aria-label="All">All</ToggleGroupItem>
              <ToggleGroupItem value="2" variant="outline" className="cursor-pointer rounded-sm" aria-label="Low">Low</ToggleGroupItem>
              <ToggleGroupItem value="3" variant="outline" className="cursor-pointer rounded-sm" aria-label="Mid">Mid</ToggleGroupItem>
              <ToggleGroupItem value="4" variant="outline" className="cursor-pointer rounded-sm" aria-label="High">High</ToggleGroupItem>
            </ToggleGroup>
          </div>
          <div className="flex flex-col gap-2">
            <Label>Display</Label>
            <ToggleGroup type="single" variant="outline" className="flex flex-row gap-2">
              <ToggleGroupItem value="1" variant="outline" className="cursor-pointer rounded-sm" aria-label="Both">Both</ToggleGroupItem>
              <ToggleGroupItem value="2" variant="outline" className="cursor-pointer rounded-sm" aria-label="Input">Input</ToggleGroupItem>
              <ToggleGroupItem value="3" variant="outline" className="cursor-pointer rounded-sm" aria-label="Output">Output</ToggleGroupItem>
            </ToggleGroup>
          </div>
          <div className="flex flex-col gap-2">
            <Label>Models</Label>
            <div className="flex flex-row gap-2">
              <Checkbox id="model-1" />
              <Label htmlFor="model-1">Model 1</Label>
            </div>
            <div className="flex flex-row gap-2">
              <Checkbox id="model-2" />
              <Label htmlFor="model-2">Model 2</Label>
            </div>
            <div className="flex flex-row gap-2">
              <Checkbox id="model-3" />
              <Label htmlFor="model-3">Model 3</Label>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
