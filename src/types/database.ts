export type WeightUnit = "kg" | "lbs";

export type ExerciseCategory =
  | "chest"
  | "back"
  | "shoulders"
  | "biceps"
  | "triceps"
  | "forearms"
  | "legs"
  | "glutes"
  | "core"
  | "cardio"
  | "other";

export type Equipment =
  | "barbell"
  | "dumbbell"
  | "machine"
  | "cable"
  | "bodyweight"
  | "kettlebell"
  | "band"
  | "other";

// ─── Table row types ───────────────────────────────────────

export interface Profile {
  id: string;
  username: string | null;
  avatar_url: string | null;
  weight_unit: WeightUnit;
  created_at: string;
  updated_at: string;
}

export interface Exercise {
  id: string;
  name: string;
  category: ExerciseCategory;
  equipment: Equipment | null;
  notes: string | null;
  is_custom: boolean;
  created_by: string | null;
  created_at: string;
}

export interface Routine {
  id: string;
  user_id: string | null;
  name: string;
  description: string | null;
  is_template: boolean;
  created_at: string;
  updated_at: string;
}

export interface RoutineDay {
  id: string;
  routine_id: string;
  day_number: number;
  name: string;
  created_at: string;
}

export interface RoutineDayExercise {
  id: string;
  routine_day_id: string;
  exercise_id: string;
  order_index: number;
  default_sets: number;
  default_reps: number;
  default_weight: number | null;
  created_at: string;
}

export interface WorkoutSession {
  id: string;
  user_id: string;
  routine_day_id: string | null;
  date: string;
  started_at: string | null;
  ended_at: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface SessionExercise {
  id: string;
  session_id: string;
  exercise_id: string;
  order_index: number;
  notes: string | null;
  created_at: string;
}

export interface SessionSet {
  id: string;
  session_exercise_id: string;
  set_number: number;
  reps: number | null;
  weight: number | null;
  is_completed: boolean;
  completed_at: string | null;
  created_at: string;
}

export interface PersonalRecord {
  id: string;
  user_id: string;
  exercise_id: string;
  best_weight: number | null;
  best_reps: number | null;
  best_volume: number | null;
  achieved_at: string;
  session_set_id: string | null;
  created_at: string;
  updated_at: string;
}

// ─── Supabase Database type (used by createClient) ─────────

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Partial<Profile>;
        Update: Partial<Profile>;
      };
      exercises: {
        Row: Exercise;
        Insert: Partial<Exercise>;
        Update: Partial<Exercise>;
      };
      routines: {
        Row: Routine;
        Insert: Partial<Routine>;
        Update: Partial<Routine>;
      };
      routine_days: {
        Row: RoutineDay;
        Insert: Partial<RoutineDay>;
        Update: Partial<RoutineDay>;
      };
      routine_day_exercises: {
        Row: RoutineDayExercise;
        Insert: Partial<RoutineDayExercise>;
        Update: Partial<RoutineDayExercise>;
      };
      workout_sessions: {
        Row: WorkoutSession;
        Insert: Partial<WorkoutSession>;
        Update: Partial<WorkoutSession>;
      };
      session_exercises: {
        Row: SessionExercise;
        Insert: Partial<SessionExercise>;
        Update: Partial<SessionExercise>;
      };
      session_sets: {
        Row: SessionSet;
        Insert: Partial<SessionSet>;
        Update: Partial<SessionSet>;
      };
      personal_records: {
        Row: PersonalRecord;
        Insert: Partial<PersonalRecord>;
        Update: Partial<PersonalRecord>;
      };
    };
  };
}
