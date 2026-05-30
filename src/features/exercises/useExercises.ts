import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { Exercise } from "@/types/database";

export function useExercises() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetch() {
      setIsLoading(true);
      const { data, error } = await supabase
        .from("exercises")
        .select("*")
        .order("name");

      if (error) {
        setError(error.message);
      } else {
        setExercises(data ?? []);
      }
      setIsLoading(false);
    }

    fetch();
  }, []);

  return { exercises, isLoading, error };
}
