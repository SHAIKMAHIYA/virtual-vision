// src/hooks/useAI.ts
import { useState, useCallback } from "react";
import type { AppState, Simulation } from "../types";
import { supabase } from "../lib/supabaseClient";

const EMPTY_SIMULATION: Simulation = {
  elements: [],
  interactions: [],
  initialScreenId: "main",
};

export const useAI = () => {
  const [state, setState] = useState<AppState>({
    idea: "",
    simulation: EMPTY_SIMULATION,
    isGenerating: false,
  });

  const generateSimulation = useCallback(async (idea: string) => {
    const trimmed = idea.trim();
    if (!trimmed) return;

    setState((prev) => ({ ...prev, isGenerating: true }));

    try {
      // call your existing backend that talks to the AI model
      const res = await fetch("http://localhost:5000/api/generate-simulation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea: trimmed }),
      });

      if (!res.ok) {
        console.error("Backend error status:", res.status);
        throw new Error("Backend error");
      }

      const data: Simulation = await res.json();

      // 1) create or reuse a project for this idea (simple: always new)
      const { data: project, error: projectError } = await supabase
        .from("projects")
        .insert({
          name: trimmed.length > 30 ? trimmed.slice(0, 27) + "..." : trimmed,
          idea: trimmed,
        })
        .select("id")
        .single();

      if (projectError) {
        console.error("Failed to create project:", projectError);
      }

      // 2) store simulation JSON
      if (project?.id) {
        const { error: simError } = await supabase.from("simulations").insert({
          project_id: project.id,
          idea: trimmed,
          simulation_json: data,
        });

        if (simError) {
          console.error("Failed to save simulation:", simError);
        }
      }

      setState({
        idea: trimmed,
        simulation: data ?? EMPTY_SIMULATION,
        isGenerating: false,
      });
    } catch (err) {
      console.error("Generation failed:", err);
      setState((prev) => ({ ...prev, isGenerating: false }));
    }
  }, []);

  return { state, generateSimulation };
};
