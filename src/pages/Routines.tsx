import { useState } from "react";
import { Plus, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import RoutineCard from "@/features/routine/RoutineCard";
import { useRoutines } from "@/hooks/useRoutines";
import {
  copyRoutineFromTemplate,
  startSession,
} from "@/features/routine/routineService";
import { useAuthStore } from "@/store/authStore";
import type { RoutineWithDays } from "@/hooks/useRoutines";

export default function Routines() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { templates, myRoutines, isLoading, error, refresh } = useRoutines();
  const [actionError, setActionError] = useState<string | null>(null);
  const [copying, setCopying] = useState<string | null>(null);
  const [starting, setStarting] = useState<string | null>(null);

  async function handleStartSession(
    routineDayId: string,
    routineDay: RoutineWithDays["days"][0],
  ) {
    if (!user) {
      navigate("/login");
      return;
    }

    setStarting(routineDayId);
    setActionError(null);

    const { sessionId, error } = await startSession(
      routineDayId,
      user.id,
      routineDay,
    );

    if (error || !sessionId) {
      setActionError(error ?? "Failed to start session");
    } else {
      navigate(`/session/${sessionId}`);
    }

    setStarting(null);
  }

  async function handleCopyRoutine(routine: RoutineWithDays) {
    if (!user) {
      navigate("/login");
      return;
    }

    setCopying(routine.id);
    setActionError(null);

    const { error } = await copyRoutineFromTemplate(routine, user.id);

    if (error) {
      setActionError(error);
    } else {
      refresh();
    }

    setCopying(null);
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 size={20} className="animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error) {
    return (
      <p className="text-center text-destructive text-sm py-12 px-4">{error}</p>
    );
  }

  return (
    <div className="flex flex-col h-full px-4 pt-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-bold tracking-tight">Routines</h1>
        {user && (
          <Button size="sm" className="gap-1.5">
            <Plus size={14} />
            New
          </Button>
        )}
      </div>

      {actionError && (
        <p className="text-sm text-destructive bg-destructive/10 px-3 py-2 rounded-md mb-3">
          {actionError}
        </p>
      )}

      <Tabs defaultValue="templates" className="flex-1">
        <TabsList className="w-full mb-4">
          <TabsTrigger value="templates" className="flex-1">
            Templates
          </TabsTrigger>
          <TabsTrigger value="mine" className="flex-1">
            My Routines
          </TabsTrigger>
        </TabsList>

        <TabsContent value="templates" className="flex flex-col gap-3">
          {templates.map((routine) => (
            <RoutineCard
              key={routine.id}
              routine={routine}
              isTemplate
              onStartSession={(dayId, day) => handleStartSession(dayId, day)}
              onCopyRoutine={handleCopyRoutine}
              copyingId={copying}
              startingId={starting}
            />
          ))}
        </TabsContent>

        <TabsContent value="mine" className="flex flex-col gap-3">
          {!user ? (
            <div className="flex flex-col items-center gap-3 py-12">
              <p className="text-center text-muted-foreground text-sm">
                Sign in to create and save your own routines.
              </p>
              <Button variant="outline" onClick={() => navigate("/login")}>
                Sign in
              </Button>
            </div>
          ) : myRoutines.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-12">
              <p className="text-center text-muted-foreground text-sm">
                No routines yet. Copy a template or create your own.
              </p>
            </div>
          ) : (
            myRoutines.map((routine) => (
              <RoutineCard
                key={routine.id}
                routine={routine}
                onStartSession={(dayId, day) => handleStartSession(dayId, day)}
                startingId={starting}
              />
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
