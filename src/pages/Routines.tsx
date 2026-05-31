import { Plus, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import RoutineCard from "@/features/routine/RoutineCard";
import { useRoutines } from "@/hooks/useRoutines";
import { useAuthStore } from "@/store/authStore";
import type { RoutineWithDays } from "@/hooks/useRoutines";

export default function Routines() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { templates, myRoutines, isLoading, error } = useRoutines();

  function handleStartSession(routineDayId: string) {
    // We'll implement session creation shortly
    console.log("Start session for day:", routineDayId);
  }

  async function handleCopyRoutine(routine: RoutineWithDays) {
    // We'll implement copy shortly
    console.log("Copy routine:", routine.name);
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
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-bold tracking-tight">Routines</h1>
        {user && (
          <Button size="sm" className="gap-1.5">
            <Plus size={14} />
            New
          </Button>
        )}
      </div>

      <Tabs defaultValue="templates" className="flex-1">
        <TabsList className="w-full mb-4">
          <TabsTrigger value="templates" className="flex-1">
            Templates
          </TabsTrigger>
          <TabsTrigger value="mine" className="flex-1">
            My Routines
          </TabsTrigger>
        </TabsList>

        {/* Templates tab */}
        <TabsContent value="templates" className="flex flex-col gap-3">
          {templates.length === 0 ? (
            <p className="text-center text-muted-foreground text-sm py-12">
              No templates available.
            </p>
          ) : (
            templates.map((routine) => (
              <RoutineCard
                key={routine.id}
                routine={routine}
                isTemplate
                onStartSession={handleStartSession}
                onCopyRoutine={handleCopyRoutine}
              />
            ))
          )}
        </TabsContent>

        {/* My routines tab */}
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
              <Button size="sm" className="gap-1.5">
                <Plus size={14} />
                Create routine
              </Button>
            </div>
          ) : (
            myRoutines.map((routine) => (
              <RoutineCard
                key={routine.id}
                routine={routine}
                onStartSession={handleStartSession}
              />
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
