"use client";

import React from "react";

// ...existing code...
type ShapeType =
  | "square"
  | "circle"
  | "triangle"
  | "process"
  | "decision"
  | "start"
  | "text"
  | "line";

interface Item {
  id: number;
  type: ShapeType;
  x: number;
  y: number;
}

interface Page {
  id: number;
  name: string;
  items: Item[];
}

export default function Options({
  pages,
  currentPage,
  setCurrentPage,
  addPage,
}: {
  pages: Page[];
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  addPage: () => void;
}) {
  const current = pages.find((p) => p.id === currentPage)!;

  return (
    <div className="flex gap-2 p-2 border-b bg-white">
      {pages.map((page) => (
        <button
          key={page.id}
          onClick={() => setCurrentPage(page.id)}
          className={`px-4 py-2 rounded ${
            currentPage === page.id ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          {page.name}
        </button>
      ))}

      <button onClick={addPage} className="px-4 py-2 bg-green-500 text-white rounded">
        +
      </button>

<button
  onClick={async () => {
    try {
      const res = await fetch("/api/savePositions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pages }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `Status ${res.status}`);
      }

      alert("Posições salvas em positions.txt");
    } catch (err) {
      console.error(err);
      alert("Erro ao salvar posições: " + (err as Error).message);
    }
  }}
  className="px-4 py-2 bg-yellow-500 text-white rounded"
>
  Salvar posições
</button>

        <button
            onClick={async () => {
            try {
                await fetch("/api/loadPositions", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ pages }),
                });
                alert("Posições carregadas de positions.txt");
            } catch (err) {
                console.error(err);
                alert("Erro ao carregar posições");
            }
            }}
            className="px-4 py-2 bg-yellow-500 text-white rounded"
        >
            Carregar posições
      </button>
    </div>
  );
}