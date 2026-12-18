import { useState, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { useSupabaseQuery } from "@/hooks/useSupabaseQuery";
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
  exercises: SessionExerciseWithSets[];
}

async function fetchSession(sessionId: string): Promise<SessionData> {
  const { data: sessionData, error: sessionError } = await supabase
    .from("workout_sessions")
    .select("id, date, started_at, ended_at, notes, routine_day_id")
    .eq("id", sessionId)
    .single();

  if (sessionError || !sessionData) {
    throw new Error(sessionError?.message ?? "Session not found");
  }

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

  if (exError || !exData) {
    throw new Error(exError?.message ?? "Failed to load exercises");
  }

  const exercises = (exData as SessionExerciseWithSets[]).map((ex) => ({
    ...ex,
    sets: [...ex.sets].sort((a, b) => a.set_number - b.set_number),
  }));

  return { ...sessionData, exercises };
}

export function useSession(sessionId: string) {
  const { data, isLoading, error, refresh } = useSupabaseQuery(
    () => fetchSession(sessionId),
    sessionId,
  );

  const [localExercises, setLocalExercises] = useState<
    SessionExerciseWithSets[] | null
  >(null);

  const exercises = localExercises ?? data?.exercises ?? [];

  const resetLocalExercises = useCallback(() => {
    setLocalExercises(null);
  }, []);

  const updateExercises = useCallback(
    (
      updater:
        | SessionExerciseWithSets[]
        | null
        | ((prev: SessionExerciseWithSets[]) => SessionExerciseWithSets[]),
    ) => {
      if (typeof updater === "function") {
        setLocalExercises((prev) => updater(prev ?? data?.exercises ?? []));
      } else {
        setLocalExercises(updater);
      }
    },
    [data],
  );

  return {
    session: data ?? null,
    exercises,
    setExercises: updateExercises,
    isLoading,
    error,
    reload: () => {
      resetLocalExercises();
      refresh();
    },
  };
}
