
import { useState, useRef, useEffect } from "react";




export function renderShape(
  type: "square" | "circle" | "triangle" | "process" | "decision" | "start" | "text"
) {
  switch (type) {





    case "square":
      return (
          <ResizeHandle/>
      );




    case "circle":
      return <div className="w-20 h-20 bg-green-500 border rounded-full" />;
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

      <div className="w-full h-full flex items-center justify-center overflow-hidden p-2 min-h-0">
        <div
          contentEditable

          className="
            w-full
            max-h-full
            overflow-y-auto
            text-center
            outline-none
            whitespace-pre-wrap
            break-words
            [overflow-wrap:anywhere]
            hover:border
          "
        >
        </div>
      </div>

    </div>
  );
}