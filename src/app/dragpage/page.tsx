"use client";

import { useState, useRef, createRef, useEffect } from "react";
import Draggable from "react-draggable";
import NavFormas from "../components/ux/navformas";
import Options from "../components/ux/options";
import { renderShape } from "../components/ux/shapes";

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

export default function Editor() {
  const [pages, setPages] = useState<Page[]>([
    {
      id: 1,
      name: "Página 1",
      items: [],
    },
  ]);

  const [currentPage, setCurrentPage] = useState<number>(1);

  const current = pages.find((p) => p.id === currentPage)!;

  // Controle para habilitar/desabilitar arrastar
  const [dragEnabled, setDragEnabled] = useState(true);
  const [shiftPressed, setShiftPressed] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Shift") setShiftPressed(true);
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === "Shift") setShiftPressed(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  const dragDisabled = !dragEnabled || shiftPressed;

  const addPage = () => {
    const newPage: Page = {
      id: Date.now(),
      name: `Página ${pages.length + 1}`,
      items: [],
    };
    setPages((prev) => [...prev, newPage]);
    setCurrentPage(newPage.id);
  };

  const addShape = (type: ShapeType) => {
    setPages((prev) =>
      prev.map((page) =>
        page.id === currentPage
          ? {
              ...page,
              items: [
                ...page.items,
                {
                  id: Date.now(),
                  type,
                  x: 0,
                  y: 0,
                },
              ],
            }
          : page
      )
    );
  };

  const handleStop = (itemId: number, x: number, y: number) => {
    setPages((prev) =>
      prev.map((page) =>
        page.id === currentPage
          ? {
              ...page,
              items: page.items.map((it) =>
                it.id === itemId ? { ...it, x, y } : it
              ),
            }
          : page
      )
    );
  };

  const nodeRefs = useRef<Record<number, React.RefObject<HTMLDivElement | null>>>({});

  const getNodeRef = (id: number): React.RefObject<HTMLDivElement | null> => {
    if (!nodeRefs.current[id]) {
      nodeRefs.current[id] = createRef<HTMLDivElement>();
    }
    return nodeRefs.current[id];
  };

  return (
    <div className="flex h-screen">
      <NavFormas addShape={addShape} />

      {/* Área principal */}
      <div className="flex-1 flex flex-col">
        {/* Abas */}
        <Options
          pages={pages}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          addPage={addPage}
        />

        {/* Controles rápidos */}
        <div className="p-2 flex items-center gap-3">
          <button
            onClick={() => setDragEnabled((s) => !s)}
            className="px-3 py-1 bg-sky-600 text-white rounded"
          >
            {dragEnabled ? "Desativar arrastar" : "Ativar arrastar"}
          </button>
          <div className="text-sm text-gray-600">{shiftPressed ? "Shift pressionado: arrastar desativado" : "Segure Shift para desativar arrastar"}</div>
        </div>

        {/* Canvas */}
        <main className="flex-1 relative bg-zinc-100 overflow-hidden">
          {current?.items.map((item) => {
            const ref = getNodeRef(item.id);

            return (
              <Draggable
                key={item.id}
                nodeRef={ref}
                defaultPosition={{ x: item.x, y: item.y }}
                onStop={(_e, data) => handleStop(item.id, data.x, data.y)}
                disabled={dragDisabled}
              >
                <div ref={ref} className="absolute cursor-move">
                  {renderShape(item.type)}
                </div>
              </Draggable>
            );
          })}
        </main>
      </div>
    </div>
  );
}
// ...existing code...