import { supabase } from "@/lib/supabase";
import { useSupabaseQuery } from "@/hooks/useSupabaseQuery";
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

async function fetchRoutines(): Promise<{
  templates: RoutineWithDays[];
  myRoutines: RoutineWithDays[];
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

  if (error) throw new Error(error.message);

  const routines = (data ?? []) as RoutineWithDays[];

  routines.forEach((r) => {
    r.days.sort((a, b) => a.day_number - b.day_number);
    r.days.forEach((d) => {
      d.exercises.sort((a, b) => a.order_index - b.order_index);
    });
  });

  return {
    templates: routines.filter((r) => r.is_template),
    myRoutines: routines.filter((r) => !r.is_template),
  };
}

export function useRoutines() {
  const { data, isLoading, error, refresh } = useSupabaseQuery(fetchRoutines);

  return {
    templates: data?.templates ?? [],
    myRoutines: data?.myRoutines ?? [],
    isLoading,
    error,
    refresh,
  };
}
