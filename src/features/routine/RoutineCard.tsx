import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Dumbbell,
  Copy,
  Play,
  Loader2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { RoutineWithDays } from "@/hooks/useRoutines";

interface Props {
  routine: RoutineWithDays;
  isTemplate?: boolean;
  onStartSession: (
    routineDayId: string,
    day: RoutineWithDays["days"][0],
  ) => void;
  onCopyRoutine?: (routine: RoutineWithDays) => void;
  copyingId?: string | null;
  startingId?: string | null;
}

export default function RoutineCard({
  routine,
  isTemplate = false,
  onStartSession,
  onCopyRoutine,
  copyingId,
  startingId,
}: Props) {
  const [expanded, setExpanded] = useState(false);
  const [expandedDay, setExpandedDay] = useState<string | null>(null);

  const isCopying = copyingId === routine.id;

  return (
    <div className="border rounded-xl overflow-hidden">
      {/* Routine header */}
      <button
        className="w-full flex items-start justify-between px-4 py-3 bg-card hover:bg-muted/50 transition-colors"
        onClick={() => setExpanded((v) => !v)}
      >
        <div className="flex flex-col items-start gap-1 text-left">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm">{routine.name}</span>
            {isTemplate && (
              <Badge variant="secondary" className="text-xs">
                Template
              </Badge>
            )}
          </div>
          {routine.description && (
            <span className="text-xs text-muted-foreground">
              {routine.description}
            </span>
          )}
          <span className="text-xs text-muted-foreground">
            {routine.days.length} {routine.days.length === 1 ? "day" : "days"}
          </span>
        </div>
        {expanded ? (
          <ChevronUp
            size={16}
            className="text-muted-foreground mt-0.5 shrink-0"
          />
        ) : (
          <ChevronDown
            size={16}
            className="text-muted-foreground mt-0.5 shrink-0"
          />
        )}
      </button>

      {/* Expanded content */}
      {expanded && (
        <div className="flex flex-col divide-y border-t">
          {/* Copy template button */}
          {isTemplate && onCopyRoutine && (
            <div className="px-4 py-2 bg-muted/30">
              <Button
                variant="outline"
                size="sm"
                className="w-full gap-2 text-xs"
                onClick={() => onCopyRoutine(routine)}
                disabled={isCopying}
              >
                {isCopying ? (
                  <Loader2 size={13} className="animate-spin" />
                ) : (
                  <Copy size={13} />
                )}
                {isCopying ? "Copying..." : "Copy to my routines"}
              </Button>
            </div>
          )}

          {/* Days */}
          {routine.days.map((day) => {
            const isStarting = startingId === day.id;

            return (
              <div key={day.id}>
                <button
                  className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-muted/50 transition-colors"
                  onClick={() =>
                    setExpandedDay(expandedDay === day.id ? null : day.id)
                  }
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-muted-foreground w-10 shrink-0">
                      Day {day.day_number}
                    </span>
                    <span className="text-sm font-medium text-left">
                      {day.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs text-muted-foreground">
                      {day.exercises.length} exercises
                    </span>
                    {expandedDay === day.id ? (
                      <ChevronUp size={14} className="text-muted-foreground" />
                    ) : (
                      <ChevronDown
                        size={14}
                        className="text-muted-foreground"
                      />
                    )}
                  </div>
                </button>

                {expandedDay === day.id && (
                  <div className="flex flex-col gap-1 px-4 pb-3">
                    {day.exercises.map((de) => (
                      <div
                        key={de.id}
                        className="flex items-center justify-between py-1.5"
                      >
                        <div className="flex items-center gap-2">
                          <Dumbbell
                            size={13}
                            className="text-muted-foreground shrink-0"
                          />
                          <span className="text-sm">{de.exercise.name}</span>
                        </div>
                        <span className="text-xs text-muted-foreground shrink-0">
                          {de.default_sets} × {de.default_reps}
                        </span>
                      </div>
                    ))}

                    <Button
                      size="sm"
                      className="w-full mt-2 gap-2"
                      onClick={() => onStartSession(day.id, day)}
                      disabled={isStarting}
                    >
                      {isStarting ? (
                        <Loader2 size={13} className="animate-spin" />
                      ) : (
                        <Play size={13} />
                      )}
                      {isStarting ? "Starting..." : "Start workout"}
                    </Button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
