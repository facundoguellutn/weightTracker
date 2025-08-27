"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Target } from "lucide-react";

interface WeightEntry {
  id: string;
  weight: number;
  date: string;
  time: string;
}

interface WeightFormProps {
  onAddWeight: (entry: WeightEntry) => void;
  goal: number | null;
  onUpdateGoal: (goal: number | null) => void;
}

export function WeightForm({ onAddWeight, goal, onUpdateGoal }: WeightFormProps) {
  const [weight, setWeight] = useState("");
  const [goalInput, setGoalInput] = useState(goal?.toString() || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!weight || isNaN(Number(weight))) {
      alert("Por favor ingresa un peso válido");
      return;
    }

    const now = new Date();
    const entry: WeightEntry = {
      id: Date.now().toString(),
      weight: Number(weight),
      date: now.toLocaleDateString('es-AR'),
      time: now.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })
    };

    onAddWeight(entry);
    setWeight("");
  };

  const handleGoalChange = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!goalInput.trim()) {
      onUpdateGoal(null);
      return;
    }
    
    if (isNaN(Number(goalInput))) {
      alert("Por favor ingresa un objetivo válido");
      return;
    }

    onUpdateGoal(Number(goalInput));
  };

  const clearGoal = () => {
    setGoalInput("");
    onUpdateGoal(null);
  };

  return (
    <div className="space-y-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Registrar Peso
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="weight" className="block text-sm font-medium mb-2">
                Peso (kg)
              </label>
              <input
                id="weight"
                type="number"
                step="0.1"
                min="0"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ej: 70.5"
                required
              />
            </div>
            <Button type="submit" className="w-full">
              Guardar Peso
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Objetivo de Peso
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleGoalChange} className="space-y-4">
            <div>
              <label htmlFor="goal" className="block text-sm font-medium mb-2">
                Peso objetivo (kg)
              </label>
              <input
                id="goal"
                type="number"
                step="0.1"
                min="0"
                value={goalInput}
                onChange={(e) => setGoalInput(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Ej: 80.0"
              />
            </div>
            <div className="flex gap-2">
              <Button type="submit" className="flex-1 bg-green-600 hover:bg-green-700">
                {goal ? "Actualizar" : "Establecer"} Objetivo
              </Button>
              {goal && (
                <Button type="button" variant="outline" onClick={clearGoal}>
                  Limpiar
                </Button>
              )}
            </div>
            {goal && (
              <div className="text-sm text-muted-foreground text-center">
                Objetivo actual: <span className="font-medium text-green-600">{goal} kg</span>
              </div>
            )}
          </form>
        </CardContent>
      </Card>
    </div>
  );
}