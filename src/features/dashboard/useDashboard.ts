import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import type { RoutineWithDays } from "@/hooks/useRoutines";

export interface RecentSession {
  id: string;
  date: string;
  started_at: string | null;
  ended_at: string | null;
  routine_day: {
    id: string;
    name: string;
    routine: {
      id: string;
      name: string;
    };
  } | null;
  set_count: number;
}

export interface DashboardData {
  recentSessions: RecentSession[];
  suggestedDay: RoutineWithDays["days"][0] | null;
  suggestedRoutine: RoutineWithDays | null;
  weeklyCount: number;
  streak: number;
  inProgressSession: { id: string; dayName: string } | null;
}

interface RawSession {
  id: string;
  date: string;
  started_at: string | null;
  ended_at: string | null;
  routine_day: {
    id: string;
    name: string;
    routine: {
      id: string;
      name: string;
    };
  } | null;
}

interface RawSetRow {
  session_exercise_id: string;
  session_exercises: {
    session_id: string;
  } | null;
}

export function useDashboard(userId: string) {
  const [data, setData] = useState<DashboardData>({
    recentSessions: [],
    suggestedDay: null,
    suggestedRoutine: null,
    weeklyCount: 0,
    streak: 0,
    inProgressSession: null,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;

    async function fetchDashboard() {
      setIsLoading(true);

      // 1. Fetch recent sessions
      const { data: sessions, error: sessionsError } = await supabase
        .from("workout_sessions")
        .select(
          `
    id, date, started_at, ended_at,
    routine_day:routine_days (
      id, name,
      routine:routines ( id, name )
    )
  `,
        )
        .eq("user_id", userId)
        .order("started_at", { ascending: false })
        .limit(10);

      if (cancelled) return;
      if (sessionsError) {
        setError(sessionsError.message);
        setIsLoading(false);
        return;
      }

      const rawSessions = (sessions ?? []) as RawSession[];

      // 2. Get completed set counts per session
      const sessionIds = rawSessions.map((s) => s.id);
      const setCounts: Record<string, number> = {};

      if (sessionIds.length > 0) {
        const { data: setsData } = await supabase
          .from("session_sets")
          .select("session_exercise_id, session_exercises!inner(session_id)")
          .in("session_exercises.session_id", sessionIds)
          .eq("is_completed", true);

        if (!cancelled && setsData) {
          (setsData as unknown as RawSetRow[]).forEach((s) => {
            const sid = s.session_exercises?.session_id;
            if (sid) setCounts[sid] = (setCounts[sid] ?? 0) + 1;
          });
        }
      }

      if (cancelled) return;

      const recentSessions: RecentSession[] = rawSessions
        .slice(0, 5)
        .map((s) => ({
          id: s.id,
          date: s.date,
          started_at: s.started_at,
          ended_at: s.ended_at,
          routine_day: s.routine_day ?? null,
          set_count: setCounts[s.id] ?? 0,
        }));

      // 3. Check for in-progress session
      const inProgressSession =
        rawSessions.find((s) => s.started_at && !s.ended_at) ?? null;

      const inProgress = inProgressSession
        ? {
            id: inProgressSession.id,
            dayName: inProgressSession.routine_day?.name ?? "Workout",
          }
        : null;

      // 4. Weekly count
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      const weeklyCount = rawSessions.filter(
        (s) => new Date(s.date) >= weekAgo,
      ).length;

      // 5. Streak
      const sessionDates = new Set(rawSessions.map((s) => s.date));
      let streak = 0;
      const cursor = new Date();
      cursor.setHours(0, 0, 0, 0);
      while (true) {
        const dateStr = cursor.toISOString().split("T")[0];
        if (sessionDates.has(dateStr)) {
          streak++;
          cursor.setDate(cursor.getDate() - 1);
        } else {
          break;
        }
      }

      // 5. Suggest next workout
      let suggestedDay = null;
      let suggestedRoutine = null;

      const { data: routines } = await supabase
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
        .eq("user_id", userId)
        .eq("is_template", false)
        .order("created_at", { ascending: true })
        .limit(1);

      if (cancelled) return;

      if (routines && routines.length > 0) {
        const routine = routines[0] as RoutineWithDays;
        routine.days.sort((a, b) => a.day_number - b.day_number);
        routine.days.forEach((d) => {
          d.exercises.sort((a, b) => a.order_index - b.order_index);
        });

        suggestedRoutine = routine;

        const lastSession = rawSessions.find(
          (s) => s.routine_day?.routine?.id === routine.id,
        );

        if (!lastSession?.routine_day) {
          suggestedDay = routine.days[0] ?? null;
        } else {
          const lastDayId = lastSession.routine_day.id;
          const lastDayIndex = routine.days.findIndex(
            (d) => d.id === lastDayId,
          );
          const nextIndex = (lastDayIndex + 1) % routine.days.length;
          suggestedDay = routine.days[nextIndex] ?? null;
        }
      }

      if (cancelled) return;

      setData({
        recentSessions,
        suggestedDay,
        suggestedRoutine,
        weeklyCount,
        streak,
        inProgressSession: inProgress,
      });
      setIsLoading(false);
    }

    fetchDashboard();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  return { data, isLoading, error };
}
