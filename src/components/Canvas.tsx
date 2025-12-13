// src/components/Canvas.tsx
import React, { useMemo, useState } from "react";
import type { Simulation, SimulationElement, Interaction } from "../types";

type SimulationCanvasProps = {
  simulation: Simulation;
};

const PHONE_WIDTH = 375;
const PHONE_HEIGHT = 750;

const SimulationCanvas: React.FC<SimulationCanvasProps> = ({ simulation }) => {
  const { elements = [], interactions = [], initialScreenId } = simulation;

  const defaultScreenId =
    initialScreenId ||
    elements.find((el) => el.type === "screen")?.id ||
    "main";

  const [currentScreenId, setCurrentScreenId] = useState<string>(
    defaultScreenId
  );

  const interactionMap = useMemo(() => {
    const map = new Map<string, Interaction[]>();
    interactions.forEach((int) => {
      const id =
        int.type === "navigate" || int.type === "toggle"
          ? int.sourceElementId
          : "";
      if (!id) return;
      const arr = map.get(id) ?? [];
      arr.push(int);
      map.set(id, arr);
    });
    return map;
  }, [interactions]);

  const screenElements = useMemo(
    () =>
      elements.filter((el) => {
        if (el.type === "screen") {
          return el.id === currentScreenId;
        }
        return !el.screenId || el.screenId === currentScreenId;
      }),
    [elements, currentScreenId]
  );

  const handleElementClick = (el: SimulationElement) => {
    const list = interactionMap.get(el.id);
    if (!list || list.length === 0) return;

    list.forEach((int) => {
      if (int.type === "navigate") {
        setCurrentScreenId(int.targetScreenId);
      }
      // toggle behaviour can be added later
    });
  };

  const hasElements = screenElements.length > 0;

  return (
    <div
      className="relative w-full bg-transparent"
      style={{ aspectRatio: `${PHONE_WIDTH}/${PHONE_HEIGHT}` }}
    >
      <div
        className="absolute inset-0"
        style={{
          boxSizing: "border-box",
          overflow: "hidden",
          background:
            "radial-gradient(circle at top, #fff7ed 0, #fffaf4 35%, #fefcf7 100%)",
        }}
      >
        {!hasElements ? (
          <div className="relative z-10 flex h-full items-center justify-center px-6 text-center text-xs text-slate-400">
            No simulation yet. Describe an app idea on the left and click{" "}
            <span className="mx-1 font-medium text-orange-600">
              “Generate UI Simulation”
            </span>
            to preview it here.
          </div>
        ) : (
          <div className="relative z-10 w-full h-full">
            {screenElements.map((el) => {
              // base absolute layout using backend coordinates
              let x = el.x;
              let y = el.y;
              let w = Math.max(40, el.width);
              let h = Math.max(24, el.height);

              if (x + w > PHONE_WIDTH) w = PHONE_WIDTH - x;
              if (y + h > PHONE_HEIGHT) h = PHONE_HEIGHT - y;
              x = Math.max(0, Math.min(x, PHONE_WIDTH - w));
              y = Math.max(0, Math.min(y, PHONE_HEIGHT - h));

              const clickable = interactionMap.has(el.id);

              const baseStyle: React.CSSProperties = {
                position: "absolute",
                left: x,
                top: y,
                width: w,
                height: h,
                borderRadius: el.style?.borderRadius ?? 16,
                backgroundColor: getBackgroundFor(el),
                color: el.style?.color ?? "#111827",
                fontSize: el.style?.fontSize ?? getFontSizeFor(el),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 8,
                overflow: "hidden",
                boxSizing: "border-box",
                border: getBorderFor(el),
                cursor: clickable ? "pointer" : "default",
                boxShadow: clickable
                  ? "0 8px 20px rgba(248,113,22,0.18)"
                  : "none",
              };

              const commonClasses =
                "truncate text-center select-none";

              const onClick = clickable
                ? () => handleElementClick(el)
                : undefined;

              switch (el.type) {
                case "button":
                  return (
                    <button
                      key={el.id}
                      style={baseStyle}
                      onClick={onClick}
                      className={`${commonClasses} font-medium`}
                    >
                      {el.content || "Button"}
                    </button>
                  );

                case "text":
                  return (
                    <div
                      key={el.id}
                      style={{
                        ...baseStyle,
                        backgroundColor: "transparent",
                        justifyContent: "flex-start",
                      }}
                      onClick={onClick}
                      className={`${commonClasses} text-left`}
                    >
                      {el.content || "Text"}
                    </div>
                  );

                case "input":
                  return (
                    <div
                      key={el.id}
                      style={baseStyle}
                      onClick={onClick}
                      className={`${commonClasses} text-left`}
                    >
                      {el.content || "Input"}
                    </div>
                  );

                case "container":
                case "screen":
                default:
                  return (
                    <div
                      key={el.id}
                      style={baseStyle}
                      onClick={onClick}
                      className={commonClasses}
                    >
                      {el.type === "container" && (el.content || "Section")}
                    </div>
                  );
              }
            })}
          </div>
        )}
      </div>
    </div>
  );
};

// helpers to choose nicer presets based on type/role
function getBackgroundFor(el: SimulationElement): string {
  if (el.type === "button") {
    return el.style?.backgroundColor ?? "#f97316";
  }
  if (el.type === "input") {
    return el.style?.backgroundColor ?? "#f3f4f6";
  }
  if (el.type === "container" || el.type === "screen") {
    return el.style?.backgroundColor ?? "rgba(248,113,22,0.04)";
  }
  // text
  return "transparent";
}

function getBorderFor(el: SimulationElement): string {
  if (el.type === "input") {
    return "1px solid rgba(148,163,184,0.8)";
  }
  if (el.type === "container" || el.type === "screen") {
    return "1px solid rgba(248,113,22,0.25)";
  }
  return "none";
}

function getFontSizeFor(el: SimulationElement): number {
  if (el.role === "title") return 20;
  if (el.role === "subtitle") return 14;
  if (el.role === "list-item") return 13;
  return 14;
}

export default SimulationCanvas;
