import { useState, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import type {
  Routine,
  RoutineDay,
  RoutineDayExercise,
  Exercise,
} from "@/types/database";

export interface RoutineDayWithExercises extends RoutineDay {
  exercises: (RoutineDayExercise & { exercise: Exercise })[];
}

export interface RoutineWithDays extends Routine {
  days: RoutineDayWithExercises[];
}

async function fetchRoutinesFromDb(): Promise<{
  data: RoutineWithDays[] | null;
  error: string | null;
}> {
  const { data, error } = await supabase
    .from("routines")
    .select(
      `
      *,
      days:routine_days (
        *,
        exercises:routine_day_exercises (
          *,
          exercise:exercises (*)
        )
      )
    `,
    )
    .order("created_at", { ascending: true });

  if (error) return { data: null, error: error.message };

  const routines = (data ?? []) as RoutineWithDays[];

  routines.forEach((r) => {
    r.days.sort((a, b) => a.day_number - b.day_number);
    r.days.forEach((d) => {
      d.exercises.sort((a, b) => a.order_index - b.order_index);
    });
  });

  return { data: routines, error: null };
}

export function useRoutines() {
  const [templates, setTemplates] = useState<RoutineWithDays[]>([]);
  const [myRoutines, setMyRoutines] = useState<RoutineWithDays[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setIsLoading(true);
    fetchRoutinesFromDb().then(({ data, error }) => {
      if (error || !data) {
        setError(error);
      } else {
        setTemplates(data.filter((r) => r.is_template));
        setMyRoutines(data.filter((r) => !r.is_template));
      }
      setIsLoading(false);
    });
  }, []);

  useState(() => {
    load();
  });

  return { templates, myRoutines, isLoading, error, refresh: load };
}
