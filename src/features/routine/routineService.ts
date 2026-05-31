import { supabase } from "@/lib/supabase";
import type { RoutineWithDays } from "@/hooks/useRoutines";
import type {
  Routine,
  RoutineDay,
  RoutineDayExercise,
  WorkoutSession,
  SessionExercise,
  SessionSet,
} from "@/types/database";

export async function copyRoutineFromTemplate(
  routine: RoutineWithDays,
  userId: string,
): Promise<{ error: string | null }> {
  const { data: newRoutine, error: routineError } = await supabase
    .from("routines")
    .insert({
      user_id: userId,
      name: routine.name,
      description: routine.description,
      is_template: false,
    } satisfies Omit<Routine, "id" | "created_at" | "updated_at">)
    .select()
    .single();

  if (routineError || !newRoutine) {
    return { error: routineError?.message ?? "Failed to create routine" };
  }

  for (const day of routine.days) {
    const { data: newDay, error: dayError } = await supabase
      .from("routine_days")
      .insert({
        routine_id: newRoutine.id,
        day_number: day.day_number,
        name: day.name,
      } satisfies Omit<RoutineDay, "id" | "created_at">)
      .select()
      .single();

    if (dayError || !newDay) {
      return { error: dayError?.message ?? "Failed to create routine day" };
    }

    const exerciseInserts = day.exercises.map(
      (de) =>
        ({
          routine_day_id: newDay.id,
          exercise_id: de.exercise_id,
          order_index: de.order_index,
          default_sets: de.default_sets,
          default_reps: de.default_reps,
          default_weight: de.default_weight,
        }) satisfies Omit<RoutineDayExercise, "id" | "created_at">,
    );

    if (exerciseInserts.length > 0) {
      const { error: exError } = await supabase
        .from("routine_day_exercises")
        .insert(exerciseInserts);

      if (exError) return { error: exError.message };
    }
  }

  return { error: null };
}

export async function startSession(
  routineDayId: string,
  userId: string,
  routineDay: RoutineWithDays["days"][0],
): Promise<{ sessionId: string | null; error: string | null }> {
  const today = new Date().toISOString().split("T")[0];

  const { data: session, error: sessionError } = await supabase
    .from("workout_sessions")
    .insert({
      user_id: userId,
      routine_day_id: routineDayId,
      date: today,
      started_at: new Date().toISOString(),
      ended_at: null,
      notes: null,
    } satisfies Omit<WorkoutSession, "id" | "created_at" | "updated_at">)
    .select()
    .single();

  if (sessionError || !session) {
    return {
      sessionId: null,
      error: sessionError?.message ?? "Failed to start session",
    };
  }

  for (const de of routineDay.exercises) {
    const { data: sessionExercise, error: seError } = await supabase
      .from("session_exercises")
      .insert({
        session_id: session.id,
        exercise_id: de.exercise_id,
        order_index: de.order_index,
        notes: null,
      } satisfies Omit<SessionExercise, "id" | "created_at">)
      .select()
      .single();

    if (seError || !sessionExercise) {
      return {
        sessionId: null,
        error: seError?.message ?? "Failed to add exercise",
      };
    }

    const sets = Array.from(
      { length: de.default_sets },
      (_, i) =>
        ({
          session_exercise_id: sessionExercise.id,
          set_number: i + 1,
          reps: de.default_reps,
          weight: de.default_weight,
          is_completed: false,
          completed_at: null,
        }) satisfies Omit<SessionSet, "id" | "created_at">,
    );

    const { error: setsError } = await supabase
      .from("session_sets")
      .insert(sets);

    if (setsError) return { sessionId: null, error: setsError.message };
  }

  return { sessionId: session.id, error: null };
}
