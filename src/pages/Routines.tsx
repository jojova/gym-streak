import { useState } from "react";
import { Plus } from "lucide-react";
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
import QueryState from "@/components/QueryState";
import PageWrapper from "@/components/PageWrapper";
import PageHeader from "@/components/PageHeader";
import type { RoutineWithDays } from "@/hooks/useRoutines";
import { toast } from "sonner";

export default function Routines() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { templates, myRoutines, isLoading, error, refresh } = useRoutines();
  const [copying, setCopying] = useState<string | null>(null);
  const [starting, setStarting] = useState<string | null>(null);

  async function handleStartSession(
    routineDayId: string,
    routineDay: RoutineWithDays["days"][0],
  ) {
    if (!user) {
      toast.info("Create a free account to start logging workouts.");
      navigate("/login");
      return;
    }
    setStarting(routineDayId);
    const { sessionId, error } = await startSession(
      routineDayId,
      user.id,
      routineDay,
    );
    if (error || !sessionId) {
      toast.error(error ?? "Failed to start session");
    } else {
      navigate(`/session/${sessionId}`);
    }
    setStarting(null);
  }

  async function handleCopyRoutine(routine: RoutineWithDays) {
    if (!user) {
      toast.info("Create a free account to start logging workouts.");
      navigate("/login");
      return;
    }
    setCopying(routine.id);
    const { error } = await copyRoutineFromTemplate(routine, user.id);
    if (error) {
      toast.error(error ?? "Failed to copy routine");
    } else {
      toast.success("Routine copied to My Routines");
      refresh();
    }
    setCopying(null);
  }

  return (
    <PageWrapper>
      <PageHeader
        title="Routines"
        action={
          user && (
            <Button
              size="sm"
              variant="outline"
              className="gap-1.5"
              onClick={() =>
                toast.info("Coming soon! Use our templates to get started.")
              }
            >
              <Plus size={14} />
              New
            </Button>
          )
        }
      />

      <Tabs defaultValue="templates">
        <TabsList className="w-full">
          <TabsTrigger value="templates" className="flex-1">
            Templates
          </TabsTrigger>
          <TabsTrigger value="mine" className="flex-1">
            My Routines
          </TabsTrigger>
        </TabsList>

        <TabsContent value="templates" className="flex flex-col gap-3 mt-4">
          <QueryState
            isLoading={isLoading}
            error={error}
            isEmpty={templates.length === 0}
            emptyMessage="No templates available."
          >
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
          </QueryState>
        </TabsContent>

        <TabsContent value="mine" className="flex flex-col gap-3 mt-4">
          {!user ? (
            <div className="flex flex-col items-center gap-3 py-12">
              <p className="text-center text-muted-foreground text-sm">
                Sign in to create and save your own routines.
              </p>
              <Button variant="outline" onClick={() => navigate("/login")}>
                Sign in
              </Button>
            </div>
          ) : (
            <QueryState
              isLoading={isLoading}
              error={error}
              isEmpty={myRoutines.length === 0}
              emptyMessage="No routines yet. Copy a template or create your own."
            >
              {myRoutines.map((routine) => (
                <RoutineCard
                  key={routine.id}
                  routine={routine}
                  onStartSession={(dayId, day) =>
                    handleStartSession(dayId, day)
                  }
                  startingId={starting}
                />
              ))}
            </QueryState>
          )}
        </TabsContent>
      </Tabs>
    </PageWrapper>
  );
}
