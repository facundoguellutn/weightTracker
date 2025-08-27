"use client";

import { Line, LineChart, XAxis, YAxis, CartesianGrid, ReferenceLine } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { TrendingDown, TrendingUp, Target } from "lucide-react";

interface WeightEntry {
  id: string;
  weight: number;
  date: string;
  time: string;
}

interface WeightChartProps {
  data: WeightEntry[];
  goal?: number | null;
}

const chartConfig = {
  weight: {
    label: "Peso",
    color: "#2563eb",
  },
  goal: {
    label: "Objetivo",
    color: "#16a34a",
  },
} satisfies ChartConfig;

export function WeightChart({ data, goal }: WeightChartProps) {
  if (data.length === 0) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Evolución del Peso
            {goal && (
              <div className="flex items-center gap-1 text-sm">
                <Target className="h-4 w-4 text-green-600" />
                <span className="text-green-600">Objetivo: {goal} kg</span>
              </div>
            )}
          </CardTitle>
          <CardDescription>No hay datos para mostrar</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-[200px] text-muted-foreground">
            Registra tu primer peso para ver el gráfico
          </div>
        </CardContent>
      </Card>
    );
  }

  const chartData = data
    .slice()
    .sort((a, b) => new Date(`${a.date} ${a.time}`).getTime() - new Date(`${b.date} ${b.time}`).getTime())
    .map((entry, index) => ({
      ...entry,
      displayDate: entry.date,
      sortIndex: index,
    }));

  const latestWeight = chartData[chartData.length - 1]?.weight;
  const previousWeight = chartData[chartData.length - 2]?.weight;
  const weightChange = previousWeight ? latestWeight - previousWeight : 0;
  const isIncreasing = weightChange > 0;

  const minWeight = Math.min(...chartData.map(d => d.weight));
  const maxWeight = Math.max(...chartData.map(d => d.weight));
  const goalAdjustedMin = goal ? Math.min(minWeight, goal) : minWeight;
  const goalAdjustedMax = goal ? Math.max(maxWeight, goal) : maxWeight;

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 flex-wrap">
          Evolución del Peso
          <div className="flex items-center gap-4 text-sm">
            {chartData.length > 1 && (
              <div className="flex items-center gap-1">
                {isIncreasing ? (
                  <TrendingUp className="h-4 w-4 text-red-500" />
                ) : weightChange < 0 ? (
                  <TrendingDown className="h-4 w-4 text-green-500" />
                ) : null}
                {weightChange !== 0 && (
                  <span className={`${isIncreasing ? 'text-red-500' : 'text-green-500'}`}>
                    {isIncreasing ? '+' : ''}{weightChange.toFixed(1)} kg
                  </span>
                )}
              </div>
            )}
            {goal && (
              <div className="flex items-center gap-1">
                <Target className="h-4 w-4 text-green-600" />
                <span className="text-green-600">Objetivo: {goal} kg</span>
              </div>
            )}
          </div>
        </CardTitle>
        <CardDescription>
          {chartData.length} medición{chartData.length !== 1 ? 'es' : ''} registrada{chartData.length !== 1 ? 's' : ''}
          {latestWeight && ` • Peso actual: ${latestWeight} kg`}
          {goal && latestWeight && (
            <>
              {' • '}
              <span className={latestWeight <= goal ? 'text-green-600' : 'text-orange-600'}>
                {latestWeight <= goal ? 'En objetivo' : `${(latestWeight - goal).toFixed(1)} kg sobre objetivo`}
              </span>
            </>
          )}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
          <LineChart accessibilityLayer data={chartData} margin={{ left: 20, right: 20 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="displayDate"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => {
                const parts = value.split('/');
                if (parts.length === 3) {
                  return `${parts[0]}/${parts[1]}`;
                }
                return value;
              }}
            />
            <YAxis
              domain={[goalAdjustedMin - 2, goalAdjustedMax + 2]}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => `${value}kg`}
            />
            <ChartTooltip 
              content={<ChartTooltipContent 
                formatter={(value, name) => [
                  `${value} kg`,
                  name === "weight" ? "Peso" : "Objetivo"
                ]}
                labelFormatter={(label, payload) => {
                  if (payload && payload[0]) {
                    const data = payload[0].payload;
                    return `${data.date} - ${data.time}`;
                  }
                  return label;
                }}
              />} 
            />
            {goal && (
              <ReferenceLine 
                y={goal} 
                stroke="var(--color-goal)" 
                strokeDasharray="5 5" 
                strokeWidth={2}
                label={{ 
                  value: `Objetivo: ${goal} kg`, 
                  position: "insideTopRight",
                  style: { 
                    fill: "var(--color-goal)", 
                    fontSize: "12px",
                    fontWeight: "600"
                  }
                }}
              />
            )}
            <Line
              dataKey="weight"
              type="monotone"
              stroke="var(--color-weight)"
              strokeWidth={3}
              dot={{ fill: "var(--color-weight)", strokeWidth: 2, r: 5 }}
              activeDot={{ r: 7, strokeWidth: 2 }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}