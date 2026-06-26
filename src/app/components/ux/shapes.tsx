
import { useState, useRef, useEffect } from "react";




export function renderShape(
  type: "square" | "circle" | "triangle" | "process" | "decision" | "start" | "text"| "line"
) {
  switch (type) {





    case "square":
      return (
          <ResizeHandle/>
      )




    case "circle":
      return <div className="w-20 h-20 bg-green-500 border rounded-full" />;


    case "line":
      return (
        <Line />
      )

    case "triangle":
      return (
        <div
          style={{
            width: 0,
            height: 0,
            borderLeft: "20px solid transparent",
            borderRight: "20px solid transparent",
            borderBottom: "35px solid red",
            
          }}
        />
      );
    case "process":
      return <div className="w-28 h-16 bg-blue-500 border rounded" />;
    case "decision":
      return (
        <div className="w-24 h-24 bg-yellow-500 border transform rotate-45" />
      );
    case "start":
      return <div className="w-20 h-20 bg-green-500 rounded-full border" />;
    case "text":
      return (
        <textarea className="min-w-[100px] min-h-[40px] border p-2 text-black"  placeholder="Enter text here..." />
      );
    default:
      return null;
  }
}


function ResizeHandle() {
  const [width, setWidth] = useState(150);
  const [height, setHeight] = useState(90);
  const [resizing, setResizing] = useState(false);

  const startX = useRef(0);
  const startY = useRef(0);
  const startWidth = useRef(0);
  const startHeight = useRef(0);

  const editorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleMouseMove(e: MouseEvent) {
      if (!resizing) return;

      const dx = e.clientX - startX.current;
      const dy = e.clientY - startY.current;

      setWidth(Math.max(40, startWidth.current + dx));
      setHeight(Math.max(40, startHeight.current + dy));
    }

    function handleMouseUp() {
      setResizing(false);
    }

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [resizing]);

  return (
    <div
      className="relative bg-yellow-500 border"
      style={{ width, height }}
    >

      <div className="w-full h-full relative">
        <label
          onClick={() => editorRef.current?.focus()}
          className="absolute inset-0 cursor-text flex items-center justify-center overflow-hidden min-h-0"
        >
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            className="
              w-full
              resize-none
              outline-none
              bg-transparent
              overflow-y-auto
              text-center
            "
          ></div>
        </label>
      </div>


      <div
        className="absolute bottom-0 right-0 w-4 h-4 bg-gray-500 cursor-se-resize"
        onMouseDown={(e) => {
          e.stopPropagation();

          startX.current = e.clientX;
          startY.current = e.clientY;
          startWidth.current = width;
          startHeight.current = height;

          setResizing(true);
        }}
      />

    </div>
  );
}


function Line() {
  const [dragging, setDragging] = useState<null | "start" | "end">(null);

  const [line, setLine] = useState({
    x1: 100,
    y1: 100,
    x2: 300,
    y2: 200,
  });

  const offsetX1 = useRef(0);
  const offsetY1 = useRef(0);
  const offsetX2 = useRef(0);
  const offsetY2 = useRef(0);

  useEffect(() => {
    function handleMove(e: MouseEvent) {
      if (!dragging) return;

      if (dragging === "end") {
        setLine((prev) => ({
          ...prev,
          x2: e.clientX - offsetX2.current,
          y2: e.clientY - offsetY2.current,
        }));
      }

      if (dragging === "start") {
        setLine((prev) => ({
          ...prev,
          x1: e.clientX - offsetX1.current,
          y1: e.clientY - offsetY1.current,
        }));
      }
    }

    function handleUp() {
      setDragging(null);
    }

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", handleUp);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", handleUp);
    };
  }, [dragging]);

  const left = Math.min(line.x1, line.x2);
  const top = Math.min(line.y1, line.y2);  
  const width = Math.abs(line.x2 - line.x1);
  const height = Math.abs(line.y2 - line.y1);

  const x1 = line.x1 - left;
  const y1 = line.y1 - top;
  const x2 = line.x2 - left;
  const y2 = line.y2 - top;

  return (
  <div
    className="absolute pointer-events-none"
    style={{
      left,
      top,
      width: Math.max(width, 1),
      height: Math.max(height, 1),
    }}
  >
    <svg className="absolute inset-0 overflow-visible pointer-events-none">
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="transparent"
        strokeWidth="20"
        className="pointer-events-auto cursor-move"
        onMouseDown={(e) => {
          e.stopPropagation();
        }}
      />

      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="black"
        strokeWidth="3"
        pointerEvents="none"
      />
    </svg>

    <div
      className="absolute w-4 h-4 bg-blue-500 rounded-full cursor-pointer pointer-events-auto"
      style={{
        left: x2 - 8,
        top: y2 - 8,
      }}
      onMouseDown={(e) => {
        e.stopPropagation();

        offsetX2.current = e.clientX - line.x2;
        offsetY2.current = e.clientY - line.y2;

        setDragging("end");
      }}
    />

    <div
      className="absolute w-4 h-4 bg-blue-500 rounded-full cursor-pointer pointer-events-auto"
      style={{
        left: x1 - 8,
        top: y1 - 8,
      }}
      onMouseDown={(e) => {
        e.stopPropagation();

        offsetX1.current = e.clientX - line.x1;
        offsetY1.current = e.clientY - line.y1;

        setDragging("start");
      }}
    />
  </div>
);
}