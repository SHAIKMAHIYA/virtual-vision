// src/types/index.ts

export type ElementRole =
  | "title"
  | "subtitle"
  | "primary-action"
  | "secondary-action"
  | "list-item"
  | "card"
  | "input"
  | "label";

export type SimulationElement = {
  id: string;
  // screen = full screen background, container = card/section
  type: "button" | "text" | "input" | "container" | "screen";
  screenId?: string; // which virtual screen this belongs to
  x: number;
  y: number;
  width: number;
  height: number;
  content: string;
  role?: ElementRole; // semantic role to choose better preset styles
  groupId?: string; // for grouping (e.g., list items in same section)
  style?: {
    backgroundColor?: string;
    color?: string;
    fontSize?: number;
    borderRadius?: number;
  };
};

export type Interaction =
  | {
      id: string;
      type: "navigate";
      sourceElementId: string;
      targetScreenId: string;
    }
  | {
      id: string;
      type: "toggle";
      sourceElementId: string;
      targetElementId: string;
    };

export type Simulation = {
  // at least one screen; if none, frontend will treat all elements as screen "main"
  elements: SimulationElement[];
  interactions?: Interaction[];
  initialScreenId?: string;
};

export type AppState = {
  idea: string;
  simulation: Simulation;
  isGenerating: boolean;
};

export type SimulationProps = {
  simulation: Simulation;
  onElementSelect?: (el: SimulationElement) => void;
};
