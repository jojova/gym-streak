import { useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Loader2, Flag, Trash2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";
import { useSession } from "@/features/session/useSession";
import SetRow from "@/features/session/SetRow";
import RestTimer from "@/features/session/RestTimer";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const REST_SECONDS = 90;

export default function Session() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const { session, exercises, setExercises, isLoading, error } = useSession(
    sessionId!,
  );
  const [restActive, setRestActive] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const isCompleted = !!session?.ended_at;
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
      .update({ reps, weight, is_completed: true, completed_at: now })
      .eq("id", setId);

    if (error) {
      toast.error("Failed to save set");
      return;
    }

    setExercises((prev) =>
      (prev ?? []).map((ex) => {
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

    if (!isCompleted) setRestActive(true);
  }

  async function handleUncompleteSet(exerciseId: string, setId: string) {
    const { error } = await supabase
      .from("session_sets")
      .update({ is_completed: false, completed_at: null })
      .eq("id", setId);

    if (error) {
      toast.error("Failed to update set");
      return;
    }

    setExercises((prev) =>
      (prev ?? []).map((ex) => {
        if (ex.id !== exerciseId) return ex;
        return {
          ...ex,
          sets: ex.sets.map((s) =>
            s.id === setId
              ? { ...s, is_completed: false, completed_at: null }
              : s,
          ),
        };
      }),
    );
  }

  async function handleAddSet(exerciseId: string, sessionExerciseId: string) {
    const ex = exercises.find((e) => e.id === exerciseId);
    if (!ex) return;

    const nextSetNumber = ex.sets.length + 1;
    const lastSet = ex.sets[ex.sets.length - 1];

    const { data: newSet, error } = await supabase
      .from("session_sets")
      .insert({
        session_exercise_id: sessionExerciseId,
        set_number: nextSetNumber,
        reps: lastSet?.reps ?? null,
        weight: lastSet?.weight ?? null,
        is_completed: false,
      })
      .select()
      .single();

    if (error || !newSet) {
      toast.error("Failed to add set");
      return;
    }

    setExercises((prev) =>
      (prev ?? []).map((ex) =>
        ex.id === exerciseId ? { ...ex, sets: [...ex.sets, newSet] } : ex,
      ),
    );
  }

  async function handleDeleteSet(exerciseId: string, setId: string) {
    const { error } = await supabase
      .from("session_sets")
      .delete()
      .eq("id", setId);

    if (error) {
      toast.error("Failed to delete set");
      return;
    }

    setExercises((prev) =>
      (prev ?? []).map((ex) => {
        if (ex.id !== exerciseId) return ex;
        const updatedSets = ex.sets
          .filter((s) => s.id !== setId)
          .map((s, i) => ({ ...s, set_number: i + 1 }));
        return { ...ex, sets: updatedSets };
      }),
    );
  }

  async function handleFinish() {
    if (!sessionId) return;
    setFinishing(true);

    const { error } = await supabase
      .from("workout_sessions")
      .update({ ended_at: new Date().toISOString() })
      .eq("id", sessionId);

    if (error) {
      toast.error("Failed to finish workout");
      setFinishing(false);
      return;
    }

    navigate("/dashboard");
  }

  async function handleDeleteSession() {
    if (!sessionId) return;
    setDeleting(true);

    const { error } = await supabase
      .from("workout_sessions")
      .delete()
      .eq("id", sessionId);

    if (error) {
      toast.error("Failed to delete session");
      setDeleting(false);
      return;
    }

    toast.success("Session deleted");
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
    <div className="flex flex-col h-screen max-w-md mx-auto">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background border-b px-4 py-3 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="text-muted-foreground">
          <ArrowLeft size={20} />
        </button>
        <div className="flex flex-col items-center">
          <span className="text-sm font-semibold">
            {isCompleted ? "Completed" : "In Progress"}
          </span>
          <span className="text-xs text-muted-foreground">
            {completedSets} / {totalSets} sets
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowDeleteDialog(true)}
            className="text-muted-foreground hover:text-destructive transition-colors p-1"
          >
            <Trash2 size={16} />
          </button>
          {!isCompleted && (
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
          )}
        </div>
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
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3
                    className={cn(
                      "font-semibold text-sm",
                      allDone && "text-primary",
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
                    ✓ Done
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 mb-1">
                <span className="w-6 shrink-0" />
                <span className="flex-1 text-xs text-muted-foreground text-center">
                  Weight
                </span>
                <span className="flex-1 text-xs text-muted-foreground text-center">
                  Reps
                </span>
                <span className="w-14 shrink-0" />
              </div>

              {ex.sets.map((set) => (
                <SetRow
                  key={set.id}
                  set={set}
                  onComplete={(setId, reps, weight) =>
                    handleCompleteSet(ex.id, setId, reps, weight)
                  }
                  onUncomplete={(setId) => handleUncompleteSet(ex.id, setId)}
                  onDelete={(setId) => handleDeleteSet(ex.id, setId)}
                />
              ))}

              <button
                onClick={() => handleAddSet(ex.id, ex.id)}
                className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <Plus size={13} />
                Add set
              </button>
            </div>
          );
        })}
      </div>

      {!isCompleted && restActive && (
        <RestTimer seconds={REST_SECONDS} onDismiss={handleDismissRest} />
      )}

      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete session?</DialogTitle>
            <DialogDescription>
              This will permanently delete this workout session and all logged
              sets. This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowDeleteDialog(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeleteSession}
              disabled={deleting}
            >
              {deleting && <Loader2 size={13} className="animate-spin mr-2" />}
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
