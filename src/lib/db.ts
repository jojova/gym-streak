import Dexie, { type Table } from "dexie";
import type {
  Profile,
  Exercise,
  Routine,
  RoutineDay,
  RoutineDayExercise,
  WorkoutSession,
  SessionExercise,
  SessionSet,
  PersonalRecord,
} from "@/types/database";

// Local records have a synced flag to track what needs pushing to Supabase
export type LocalRecord<T> = T & { synced: boolean };

class GymStreakDB extends Dexie {
  profiles!: Table<LocalRecord<Profile>>;
  exercises!: Table<Exercise>; // global exercises never need syncing
  routines!: Table<LocalRecord<Routine>>;
  routine_days!: Table<LocalRecord<RoutineDay>>;
  routine_day_exercises!: Table<LocalRecord<RoutineDayExercise>>;
  workout_sessions!: Table<LocalRecord<WorkoutSession>>;
  session_exercises!: Table<LocalRecord<SessionExercise>>;
  session_sets!: Table<LocalRecord<SessionSet>>;
  personal_records!: Table<LocalRecord<PersonalRecord>>;

  constructor() {
    super("gymstreak");

    this.version(1).stores({
      profiles: "id",
      exercises: "id, category, equipment, is_custom",
      routines: "id, user_id, is_template",
      routine_days: "id, routine_id",
      routine_day_exercises: "id, routine_day_id, exercise_id",
      workout_sessions: "id, user_id, date, routine_day_id",
      session_exercises: "id, session_id, exercise_id",
      session_sets: "id, session_exercise_id",
      personal_records: "id, user_id, exercise_id, [user_id+exercise_id]",
    });
  }
}

export const localDb = new GymStreakDB();
