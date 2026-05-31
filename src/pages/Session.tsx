import { useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Loader2, Flag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";
import { useSession } from "@/features/session/useSession";
import SetRow from "@/features/session/SetRow";
import RestTimer from "@/features/session/RestTimer";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const REST_SECONDS = 90;

export default function Session() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const { session, exercises, setExercises, isLoading, error } = useSession(
    sessionId!,
  );
  const [restActive, setRestActive] = useState(false);
  const [finishing, setFinishing] = useState(false);

  const handleDismissRest = useCallback(() => setRestActive(false), []);

  async function handleCompleteSet(
    exerciseId: string,
    setId: string,
    reps: number,
    weight: number | null,
  ) {
    const now = new Date().toISOString();

    const { error } = await supabase
      .from("session_sets")
      .update({
        reps,
        weight,
        is_completed: true,
        completed_at: now,
      })
      .eq("id", setId);

    if (error) {
      toast.error("Failed to save set");
      return;
    }

    // Update local state immediately for responsiveness
    setExercises((prev) =>
      prev.map((ex) => {
        if (ex.id !== exerciseId) return ex;
        return {
          ...ex,
          sets: ex.sets.map((s) =>
            s.id === setId
              ? { ...s, reps, weight, is_completed: true, completed_at: now }
              : s,
          ),
        };
      }),
    );

    setRestActive(true);
  }

  async function handleFinish() {
    if (!sessionId) return;
    setFinishing(true);

    const { error: finishError } = await supabase
      .from("workout_sessions")
      .update({ ended_at: new Date().toISOString() })
      .eq("id", sessionId);

    if (finishError) {
      toast.error("Failed to finish workout");
      setFinishing(false);
      return;
    }

    navigate("/dashboard");
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 size={20} className="animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error || !session) {
    return (
      <p className="text-center text-destructive text-sm py-12 px-4">
        {error ?? "Session not found"}
      </p>
    );
  }

  const totalSets = exercises.reduce((acc, ex) => acc + ex.sets.length, 0);
  const completedSets = exercises.reduce(
    (acc, ex) => acc + ex.sets.filter((s) => s.is_completed).length,
    0,
  );
  const progress = totalSets > 0 ? (completedSets / totalSets) * 100 : 0;

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background border-b px-4 py-3 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="text-muted-foreground">
          <ArrowLeft size={20} />
        </button>
        <div className="flex flex-col items-center">
          <span className="text-sm font-semibold">Workout</span>
          <span className="text-xs text-muted-foreground">
            {completedSets} / {totalSets} sets
          </span>
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={handleFinish}
          disabled={finishing}
          className="gap-1.5"
        >
          {finishing ? (
            <Loader2 size={13} className="animate-spin" />
          ) : (
            <Flag size={13} />
          )}
          Finish
        </Button>
      </header>

      {/* Progress bar */}
      <div className="w-full h-1 bg-muted">
        <div
          className="h-1 bg-primary transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Exercises */}
      <div className="flex-1 overflow-y-auto pb-32">
        {exercises.map((ex) => {
          const allDone = ex.sets.every((s) => s.is_completed);

          return (
            <div key={ex.id} className="border-b px-4 py-4">
              {/* Exercise header */}
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3
                    className={cn(
                      "font-semibold text-sm",
                      allDone && "text-muted-foreground",
                    )}
                  >
                    {ex.exercise.name}
                  </h3>
                  <p className="text-xs text-muted-foreground capitalize">
                    {ex.exercise.equipment ?? ex.exercise.category}
                  </p>
                </div>
                {allDone && (
                  <span className="text-xs text-primary font-medium">
                    Done ✓
                  </span>
                )}
              </div>

              {/* Set column headers */}
              <div className="flex items-center gap-2 mb-1 px-0">
                <span className="w-6 shrink-0" />
                <span className="flex-1 text-xs text-muted-foreground text-center">
                  Weight
                </span>
                <span className="flex-1 text-xs text-muted-foreground text-center">
                  Reps
                </span>
                <span className="w-8 shrink-0" />
              </div>

              {/* Sets */}
              {ex.sets.map((set) => (
                <SetRow
                  key={set.id}
                  set={set}
                  onComplete={(setId, reps, weight) =>
                    handleCompleteSet(ex.id, setId, reps, weight)
                  }
                />
              ))}
            </div>
          );
        })}
      </div>

      {/* Rest timer */}
      {restActive && (
        <RestTimer seconds={REST_SECONDS} onDismiss={handleDismissRest} />
      )}
    </div>
  );
}
