"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus } from "lucide-react";

interface WeightEntry {
  id: string;
  weight: number;
  date: string;
  time: string;
}

interface WeightFormProps {
  onAddWeight: (entry: WeightEntry) => void;
}

export function WeightForm({ onAddWeight }: WeightFormProps) {
  const [weight, setWeight] = useState("");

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

  return (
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
  );
}