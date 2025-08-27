"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Edit, Trash2, Check, X, History } from "lucide-react";

interface WeightEntry {
  id: string;
  weight: number;
  date: string;
  time: string;
}

interface WeightTableProps {
  data: WeightEntry[];
  onUpdateWeight: (id: string, newWeight: number) => void;
  onDeleteWeight: (id: string) => void;
}

export function WeightTable({ data, onUpdateWeight, onDeleteWeight }: WeightTableProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editWeight, setEditWeight] = useState("");

  const handleEdit = (entry: WeightEntry) => {
    setEditingId(entry.id);
    setEditWeight(entry.weight.toString());
  };

  const handleSave = () => {
    if (!editWeight || isNaN(Number(editWeight)) || editingId === null) {
      alert("Por favor ingresa un peso válido");
      return;
    }

    onUpdateWeight(editingId, Number(editWeight));
    setEditingId(null);
    setEditWeight("");
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditWeight("");
  };

  const handleDelete = (id: string) => {
    if (confirm("¿Estás seguro de que quieres eliminar esta medición?")) {
      onDeleteWeight(id);
    }
  };

  const sortedData = data
    .slice()
    .sort((a, b) => new Date(`${b.date} ${b.time}`).getTime() - new Date(`${a.date} ${a.time}`).getTime());

  if (data.length === 0) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="h-5 w-5" />
            Historial de Mediciones
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-[100px] text-muted-foreground">
            No hay mediciones registradas
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <History className="h-5 w-5" />
          Historial de Mediciones
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b">
                <th className="text-left p-3 font-medium">Fecha</th>
                <th className="text-left p-3 font-medium">Hora</th>
                <th className="text-left p-3 font-medium">Peso</th>
                <th className="text-right p-3 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {sortedData.map((entry) => (
                <tr key={entry.id} className="border-b hover:bg-muted/50">
                  <td className="p-3">{entry.date}</td>
                  <td className="p-3">{entry.time}</td>
                  <td className="p-3">
                    {editingId === entry.id ? (
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        value={editWeight}
                        onChange={(e) => setEditWeight(e.target.value)}
                        className="w-20 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        autoFocus
                      />
                    ) : (
                      `${entry.weight} kg`
                    )}
                  </td>
                  <td className="p-3">
                    <div className="flex gap-2 justify-end">
                      {editingId === entry.id ? (
                        <>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleSave}
                            className="h-8 w-8 p-0 text-green-600 hover:text-green-700 hover:bg-green-50"
                          >
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleCancel}
                            className="h-8 w-8 p-0 text-gray-600 hover:text-gray-700 hover:bg-gray-50"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEdit(entry)}
                            className="h-8 w-8 p-0 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(entry.id)}
                            className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 text-sm text-muted-foreground">
          Total de mediciones: {data.length}
        </div>
      </CardContent>
    </Card>
  );
}