"use client";

import { WeightForm } from "@/components/weight-form";
import { WeightChart } from "@/components/weight-chart";
import { WeightTable } from "@/components/weight-table";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Scale } from "lucide-react";

interface WeightEntry {
  id: string;
  weight: number;
  date: string;
  time: string;
}

export default function Home() {
  const [weightData, setWeightData, isLoaded] = useLocalStorage<WeightEntry[]>("weightTracker", []);
  const [goal, setGoal, isGoalLoaded] = useLocalStorage<number | null>("weightGoal", null);

  const handleAddWeight = (entry: WeightEntry) => {
    setWeightData((prevData) => [...prevData, entry]);
  };

  const handleUpdateWeight = (id: string, newWeight: number) => {
    setWeightData((prevData) =>
      prevData.map((entry) =>
        entry.id === id ? { ...entry, weight: newWeight } : entry
      )
    );
  };

  const handleDeleteWeight = (id: string) => {
    setWeightData((prevData) => prevData.filter((entry) => entry.id !== id));
  };

  const handleUpdateGoal = (newGoal: number | null) => {
    setGoal(newGoal);
  };

  if (!isLoaded || !isGoalLoaded) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex items-center gap-3">
          <Scale className="h-8 w-8 text-primary animate-pulse" />
          <span className="text-lg">Cargando...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-7xl space-y-8">
        <header className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <Scale className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold tracking-tight">Weight Tracker</h1>
          </div>
          <p className="text-xl text-muted-foreground">
            Registra y visualiza la evolución de tu peso a lo largo del tiempo
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <WeightForm 
              onAddWeight={handleAddWeight} 
              goal={goal}
              onUpdateGoal={handleUpdateGoal}
            />
          </div>
          
          <div className="lg:col-span-2">
            <WeightChart data={weightData} goal={goal} />
          </div>
        </div>

        <div className="w-full">
          <WeightTable
            data={weightData}
            onUpdateWeight={handleUpdateWeight}
            onDeleteWeight={handleDeleteWeight}
          />
        </div>
      </div>
    </div>
  );
}
