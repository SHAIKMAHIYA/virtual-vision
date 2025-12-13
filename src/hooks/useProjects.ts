// src/hooks/useProjects.ts
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export type ProjectRow = {
  id: string;
  name: string;
  idea: string;
  created_at: string;
};

export type RecentRow = {
  id: string;
  idea: string;
  project_name: string | null;
  created_at: string;
};

export const useProjects = () => {
  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [recent, setRecent] = useState<RecentRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);

      const { data: proj, error: projError } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });

      if (projError) {
        console.error("Failed to load projects:", projError);
      }

      const { data: rec, error: recError } = await supabase
        .from("recent_simulations")
        .select("*");

      if (recError) {
        console.error("Failed to load recent simulations:", recError);
      }

      setProjects(proj ?? []);
      setRecent(rec ?? []);
      setLoading(false);
    };

    load();
  }, []);

  return { projects, recent, loading };
};

