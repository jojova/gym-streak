import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

export interface CalendarSession {
  id: string;
  date: string;
  dayName: string | null;
  ended_at: string | null;
}

interface RawCalendarSession {
  id: string;
  date: string;
  ended_at: string | null;
  routine_day: { name: string } | null;
}

export function useWorkoutCalendar(
  userId: string,
  year: number,
  month: number,
) {
  const [sessions, setSessions] = useState<CalendarSession[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;

    async function fetch() {
      setIsLoading(true);

      const start = `${year}-${String(month).padStart(2, "0")}-01`;
      const lastDay = new Date(year, month, 0).getDate();
      const end = `${year}-${String(month).padStart(2, "0")}-${lastDay}`;

      const { data } = await supabase
        .from("workout_sessions")
        .select(
          `
          id, date, ended_at,
          routine_day:routine_days ( name )
        `,
        )
        .eq("user_id", userId)
        .gte("date", start)
        .lte("date", end)
        .order("date", { ascending: true });

      if (cancelled) return;

      setSessions(
        (data ?? []).map((s: RawCalendarSession) => ({
          id: s.id,
          date: s.date,
          ended_at: s.ended_at,
          dayName: s.routine_day?.name ?? null,
        })),
      );
      setIsLoading(false);
    }

    fetch();
    return () => {
      cancelled = true;
    };
  }, [userId, year, month]);

  return { sessions, isLoading };
}
