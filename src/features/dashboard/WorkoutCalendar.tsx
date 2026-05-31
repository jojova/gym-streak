import { useState } from "react";
import { ChevronLeft, ChevronRight, Flame } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useWorkoutCalendar } from "./useWorkoutCalendar";

const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

interface Props {
  userId: string;
  currentStreak: number;
}

export default function WorkoutCalendar({ userId, currentStreak }: Props) {
  const navigate = useNavigate();
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth() + 1);

  const { sessions, isLoading } = useWorkoutCalendar(userId, year, month);

  const sessionMap = new Map(sessions.map((s) => [s.date, s]));

  const firstDay = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();
  const todayStr = today.toISOString().split("T")[0];

  // Longest streak from this month's sessions
  const sortedDates = sessions
    .filter((s) => s.ended_at)
    .map((s) => s.date)
    .sort();

  let longestStreak = 0;
  let tempStreak = 0;
  let prevDate: Date | null = null;

  for (const dateStr of sortedDates) {
    const curr = new Date(dateStr);
    if (prevDate) {
      const diff =
        (curr.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24);
      if (diff === 1) {
        tempStreak++;
      } else {
        tempStreak = 1;
      }
    } else {
      tempStreak = 1;
    }
    if (tempStreak > longestStreak) longestStreak = tempStreak;
    prevDate = curr;
  }

  function prevMonth() {
    if (month === 1) {
      setMonth(12);
      setYear((y) => y - 1);
    } else setMonth((m) => m - 1);
  }

  function nextMonth() {
    const isCurrentMonth =
      year === today.getFullYear() && month === today.getMonth() + 1;
    if (isCurrentMonth) return;
    if (month === 12) {
      setMonth(1);
      setYear((y) => y + 1);
    } else setMonth((m) => m + 1);
  }

  const isCurrentMonth =
    year === today.getFullYear() && month === today.getMonth() + 1;

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div>
      {/* Streak summary */}
      <div className="flex items-center justify-around mb-4 pb-3 border-b">
        <div className="flex flex-col items-center gap-0.5">
          <div className="flex items-center gap-1">
            <Flame size={13} className="text-orange-500" />
            <span className="text-lg font-bold">{currentStreak}</span>
          </div>
          <span className="text-xs text-muted-foreground">Current streak</span>
        </div>
        <div className="w-px h-8 bg-border" />
        <div className="flex flex-col items-center gap-0.5">
          <div className="flex items-center gap-1">
            <Flame size={13} className="text-orange-300" />
            <span className="text-lg font-bold">{longestStreak}</span>
          </div>
          <span className="text-xs text-muted-foreground">This month</span>
        </div>
        <div className="w-px h-8 bg-border" />
        <div className="flex flex-col items-center gap-0.5">
          <span className="text-lg font-bold">
            {sessions.filter((s) => s.ended_at).length}
          </span>
          <span className="text-xs text-muted-foreground">Workouts</span>
        </div>
      </div>

      {/* Month navigation */}
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={prevMonth}
          className="p-1 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ChevronLeft size={16} />
        </button>
        <span className="text-sm font-semibold">
          {MONTHS[month - 1]} {year}
        </span>
        <button
          onClick={nextMonth}
          disabled={isCurrentMonth}
          className={cn(
            "p-1 transition-colors",
            isCurrentMonth
              ? "text-muted-foreground/30"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 mb-1">
        {DAYS.map((d) => (
          <div
            key={d}
            className="text-center text-xs text-muted-foreground py-1"
          >
            {d}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      {isLoading ? (
        <div className="h-40 flex items-center justify-center">
          <span className="text-xs text-muted-foreground">Loading...</span>
        </div>
      ) : (
        <div className="grid grid-cols-7 gap-y-1">
          {cells.map((day, i) => {
            if (!day) return <div key={`empty-${i}`} />;

            const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
            const session = sessionMap.get(dateStr);
            const isToday = dateStr === todayStr;
            const isCompleted = !!session?.ended_at;
            const isInProgress = !!session && !session.ended_at;

            return (
              <button
                key={day}
                onClick={() => session && navigate(`/session/${session.id}`)}
                disabled={!session}
                className={cn(
                  "flex flex-col items-center justify-center aspect-square rounded-lg text-xs transition-colors",
                  isToday && !session && "border border-orange-400/50",
                  isCompleted && "bg-orange-500 text-white",
                  isInProgress &&
                    "bg-orange-200 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300",
                  !session && "text-foreground",
                  session
                    ? "cursor-pointer hover:opacity-80"
                    : "cursor-default",
                )}
              >
                <span className={cn("font-medium", isToday && "font-bold")}>
                  {day}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Legend */}
      <div className="flex items-center gap-4 mt-3 justify-center">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-sm bg-orange-500" />
          <span className="text-xs text-muted-foreground">Completed</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-sm bg-orange-200 dark:bg-orange-900/40" />
          <span className="text-xs text-muted-foreground">In progress</span>
        </div>
      </div>
    </div>
  );
}
