import * as React from "react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

import { useAttemptsHistory } from "@/features/attempts/hooks";

const attemptsChartConfig = {
  newAttempts: {
    label: "New Attempts",
    color: "var(--muted-foreground)",
  },
  submittedAttempts: {
    label: "Submitted Attempts",
    color: "var(--muted-foreground)",
  },
} satisfies ChartConfig;

type TimeRange = "7d" | "14d" | "30d";

export const AttemptsHistoryChart: React.FC = () => {
  const [timeRange, setTimeRange] = React.useState<TimeRange>("30d");

  const days = timeRange === "7d" ? 7 : timeRange === "30d" ? 30 : 14;

  const { data, loading, error } = useAttemptsHistory(days);

  const handleChangeTimeRange = (value: string) => {
    if (!value) return;
    setTimeRange(value as TimeRange);
  };

  const hasData = data && data.length > 0;

  return (
    <Card className="@container/card">
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <div>
          <CardTitle>Attempts Activity</CardTitle>
          <CardDescription>
            New vs submitted attempts for the selected period
          </CardDescription>
        </div>

        <div className="flex items-center gap-2">
          <ToggleGroup
            type="single"
            value={timeRange}
            onValueChange={handleChangeTimeRange}
            className="hidden @[768px]/card:flex"
            variant="outline"
          >
            <ToggleGroupItem value="7d">Last 7 days</ToggleGroupItem>
            <ToggleGroupItem value="14d">Last 14 days</ToggleGroupItem>
            <ToggleGroupItem value="30d">Last 30 days</ToggleGroupItem>
          </ToggleGroup>

          <Select value={timeRange} onValueChange={handleChangeTimeRange}>
            <SelectTrigger
              className="w-40 @[768px]/card:hidden"
              aria-label="Select time range"
              size="sm"
            >
              <SelectValue placeholder="Select range" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="7d" className="rounded-lg">
                Last 7 days
              </SelectItem>
              <SelectItem value="14d" className="rounded-lg">
                Last 14 days
              </SelectItem>
              <SelectItem value="30d" className="rounded-lg">
                Last 30 days
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>

      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        {loading && (
          <div className="h-[250px] w-full animate-pulse rounded-lg bg-muted" />
        )}

        {!loading && error && (
          <div className="h-[250px] w-full flex items-center justify-center text-sm text-destructive">
            Failed to load attempts history: {error}
          </div>
        )}

        {!loading && !error && !hasData && (
          <div className="h-[250px] w-full flex items-center justify-center text-sm text-muted-foreground">
            No attempts data available for this period.
          </div>
        )}

        {!loading && !error && hasData && (
          <ChartContainer
            config={attemptsChartConfig}
            className="aspect-auto h-[250px] w-full"
          >
            <AreaChart data={data}>
              <defs>
                <linearGradient
                  id="fillNewAttempts"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="var(--color-newAttempts)"
                    stopOpacity={0.9}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-newAttempts)"
                    stopOpacity={0.0}
                  />
                </linearGradient>
                <linearGradient
                  id="fillSubmittedAttempts"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="var(--color-submittedAttempts)"
                    stopOpacity={0.9}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-submittedAttempts)"
                    stopOpacity={0.0}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid vertical={false} />

              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                minTickGap={32}
                tickFormatter={(value) => {
                  const date = new Date(value);
                  return date.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  });
                }}
              />

              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    labelFormatter={(value) =>
                      new Date(value as string).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })
                    }
                    indicator="dot"
                  />
                }
              />

              <Area
                dataKey="newAttempts"
                name="New Attempts"
                type="natural"
                fill="url(#fillNewAttempts)"
                stroke="var(--color-newAttempts)"
                strokeOpacity={0.75}
                stackId="a"
              />
              <Area
                dataKey="submittedAttempts"
                name="Submitted Attempts"
                type="natural"
                fill="url(#fillSubmittedAttempts)"
                stroke="var(--color-submittedAttempts)"
                strokeOpacity={0.75}
                stackId="a"
              />
            </AreaChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
};
