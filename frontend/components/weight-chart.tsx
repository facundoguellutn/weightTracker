"use client";

import { Line, LineChart, XAxis, YAxis, CartesianGrid } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { TrendingDown, TrendingUp } from "lucide-react";

interface WeightEntry {
  id: string;
  weight: number;
  date: string;
  time: string;
}

interface WeightChartProps {
  data: WeightEntry[];
}

const chartConfig = {
  weight: {
    label: "Peso",
    color: "#2563eb",
  },
} satisfies ChartConfig;

export function WeightChart({ data }: WeightChartProps) {
  if (data.length === 0) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Evolución del Peso</CardTitle>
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

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Evolución del Peso
          {chartData.length > 1 && (
            <div className="flex items-center gap-1 text-sm">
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
        </CardTitle>
        <CardDescription>
          {chartData.length} medición{chartData.length !== 1 ? 'es' : ''} registrada{chartData.length !== 1 ? 's' : ''}
          {latestWeight && ` • Peso actual: ${latestWeight} kg`}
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
              domain={['dataMin - 2', 'dataMax + 2']}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => `${value}kg`}
            />
            <ChartTooltip 
              content={<ChartTooltipContent 
                formatter={(value, name) => [
                  `${value} kg`,
                  "Peso"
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