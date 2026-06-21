// ...existing code...
import React from "react";

type ShapeType =
  | "square"
  | "circle"
  | "triangle"
  | "process"
  | "decision"
  | "start"
  | "text"
  | "line";

export default function NavFormas({
  addShape,
}: {
  addShape: (type: ShapeType) => void;
}) {
  return (
    <aside className="w-72 bg-zinc-900 text-white p-4 overflow-y-auto">
      <h2 className="text-xl font-bold mb-4">Formas</h2>

      <div className="space-y-2">
        <button
          onClick={() => addShape("square")}
          className="w-full p-3 bg-zinc-700 rounded hover:bg-zinc-600"
        >
          Quadrado
        </button>

        <button
          onClick={() => addShape("circle")}
          className="w-full p-3 bg-zinc-700 rounded hover:bg-zinc-600"
        >
          Círculo
        </button>

        <button
          onClick={() => addShape("triangle")}
          className="w-full p-3 bg-zinc-700 rounded hover:bg-zinc-600"
        >
          Triângulo
        </button>

        <button
          onClick={() => addShape("line")}
          className="w-full p-3 bg-zinc-700 rounded hover:bg-zinc-600"
        >
          Linha
        </button>

        <hr className="my-4" />

        <h3 className="font-bold">Fluxograma</h3>

        <button
          onClick={() => addShape("process")}
          className="w-full p-3 bg-blue-700 rounded hover:bg-blue-600"
        >
          Processo
        </button>

        <button
          onClick={() => addShape("decision")}
          className="w-full p-3 bg-yellow-700 rounded hover:bg-yellow-600"
        >
          Decisão
        </button>

        <button
          onClick={() => addShape("start")}
          className="w-full p-3 bg-green-700 rounded hover:bg-green-600"
        >
          Início / Fim
        </button>

        <button
          onClick={() => addShape("text")}
          className="w-full p-3 bg-purple-700 rounded hover:bg-purple-600"
        >
          Texto
        </button>
      </div>
    </aside>
  );
}
// ...existing code...