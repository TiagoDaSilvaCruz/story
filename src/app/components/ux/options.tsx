"use client";

import React from "react";
import { useState, useRef } from "react";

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
  setPages,
  currentPage,
  setCurrentPage,
}: {
  pages: Page[];
  setPages: React.Dispatch<React.SetStateAction<Page[]>>;
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
}) {
  const current = pages.find((p) => p.id === currentPage)!;
  const [OpacidadePopUp, setOpacidadePopUp] = useState(1);
  const [nomePage, setNomePage] = useState("");
  const loadInputRef = useRef<HTMLInputElement>(null);

  const addPage = () => {
    const newPage: Page = {
      id: Date.now(),
      name: nomePage,
      items: [],
    };
    setPages((prev) => [...prev, newPage]);
    setCurrentPage(newPage.id);
  };


  if (!current) {
    return <div>Erro: Página atual não encontrada</div>;
  }

  return (
    <div className="flex gap-2 p-2 border-b bg-white">

      <input
        value={nomePage}
        onChange={(e) => {
          const novoNome = e.target.value;

          setNomePage(novoNome);

          setPages((prev) =>
            prev.map((page) =>
              page.id === currentPage
                ? { ...page, name: novoNome }
                : page
            )
          );
        }}
        placeholder="Nome da página"
      />


      {pages.map((page) => (
        <button
          key={page.id}
          onClick={() => setCurrentPage(page.id)}
          className={`px-4 py-2 rounded ${
            currentPage === page.id
              ? "bg-blue-500 text-white"
              : "bg-gray-200"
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
          if (loadInputRef.current) {
            loadInputRef.current.click();
          }
        }}
          className="px-4 py-2 bg-yellow-500 text-white rounded"
      >
          Carregar posições
      </button>


      <input
        ref={loadInputRef}  
        type="file"
        accept=".txt"
        
        className="invisible"

        onChange={async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;

          try {
            const formData = new FormData();
            formData.append("file", file);

            const response = await fetch("/api/loadPositions", {
              method: "POST",
              body: formData,
            });

            const data = await response.json();

            setPages(data.pages);

            alert("Posições carregadas do arquivo!");
          } catch (err) {
            console.error(err);
            alert("Erro ao carregar posições");
          }
        }}

      />

    </div>
  );
}

    