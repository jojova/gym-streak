import { supabase } from "@/lib/supabase";
import { useSupabaseQuery } from "@/hooks/useSupabaseQuery";
import type { Exercise } from "@/types/database";

async function fetchExercises(): Promise<Exercise[]> {
  const { data, error } = await supabase
    .from("exercises")
    .select("*")
    .order("name");

  if (error) throw new Error(error.message);
  return (data ?? []) as unknown as Exercise[];
}

export function useExercises() {
  const { data, isLoading, error } = useSupabaseQuery(fetchExercises);
  return { exercises: data ?? [], isLoading, error };
}
