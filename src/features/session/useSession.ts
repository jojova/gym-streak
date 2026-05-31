import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import type { Exercise, SessionExercise, SessionSet } from "@/types/database";

export type { SessionSet };

export interface SessionExerciseWithSets extends SessionExercise {
  exercise: Exercise;
  sets: SessionSet[];
}

export interface SessionData {
  id: string;
  date: string;
  started_at: string | null;
  ended_at: string | null;
  notes: string | null;
  routine_day_id: string | null;
}

export function useSession(sessionId: string) {
  const [session, setSession] = useState<SessionData | null>(null);
  const [exercises, setExercises] = useState<SessionExerciseWithSets[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function fetchSession() {
      setIsLoading(true);

      const { data: sessionData, error: sessionError } = await supabase
        .from("workout_sessions")
        .select("id, date, started_at, ended_at, notes, routine_day_id")
        .eq("id", sessionId)
        .single();

      if (cancelled) return;

      if (sessionError || !sessionData) {
        setError(sessionError?.message ?? "Session not found");
        setIsLoading(false);
        return;
      }

      setSession(sessionData);

      const { data: exData, error: exError } = await supabase
        .from("session_exercises")
        .select(
          `
          *,
          exercise:exercises (*),
          sets:session_sets (*)
        `,
        )
        .eq("session_id", sessionId)
        .order("order_index");

      if (cancelled) return;

      if (exError || !exData) {
        setError(exError?.message ?? "Failed to load exercises");
        setIsLoading(false);
        return;
      }

      const parsed = (exData as SessionExerciseWithSets[]).map((ex) => ({
        ...ex,
        sets: [...ex.sets].sort((a, b) => a.set_number - b.set_number),
      }));

      setExercises(parsed);
      setIsLoading(false);
    }

    fetchSession();

    return () => {
      cancelled = true;
    };
  }, [sessionId, refreshCount]);

  const reload = useCallback(() => {
    setRefreshCount((c) => c + 1);
  }, []);

  return { session, exercises, setExercises, isLoading, error, reload };
}
