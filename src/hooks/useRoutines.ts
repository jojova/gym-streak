import { useState, useEffect } from "react";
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

export function useRoutines() {
  const [templates, setTemplates] = useState<RoutineWithDays[]>([]);
  const [myRoutines, setMyRoutines] = useState<RoutineWithDays[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function fetchRoutines() {
      setIsLoading(true);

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

      if (cancelled) return;

      if (error) {
        setError(error.message);
        setIsLoading(false);
        return;
      }

      const routines = (data ?? []) as RoutineWithDays[];

      routines.forEach((r) => {
        r.days.sort((a, b) => a.day_number - b.day_number);
        r.days.forEach((d) => {
          d.exercises.sort((a, b) => a.order_index - b.order_index);
        });
      });

      setTemplates(routines.filter((r) => r.is_template));
      setMyRoutines(routines.filter((r) => !r.is_template));
      setIsLoading(false);
    }

    fetchRoutines();

    return () => {
      cancelled = true;
    };
  }, [refreshCount]);

  function refresh() {
    setRefreshCount((c) => c + 1);
  }

  return { templates, myRoutines, isLoading, error, refresh };
}
