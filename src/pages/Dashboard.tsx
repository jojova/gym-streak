import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Flame,
  Calendar,
  Play,
  ChevronRight,
  Dumbbell,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuthStore } from "@/store/authStore";
import { useDashboard } from "@/features/dashboard/useDashboard";
import { startSession } from "@/features/routine/routineService";
import { toast } from "sonner";
import WorkoutCalendar from "@/features/dashboard/WorkoutCalendar";
import PageWrapper from "@/components/PageWrapper";
import SectionHeader from "@/components/SectionHeader";
import QueryState from "@/components/QueryState";

function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (dateStr === today.toISOString().split("T")[0]) return "Today";
  if (dateStr === yesterday.toISOString().split("T")[0]) return "Yesterday";
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function formatDuration(started: string | null, ended: string | null) {
  if (!started || !ended) return null;
  const mins = Math.round(
    (new Date(ended).getTime() - new Date(started).getTime()) / 60000,
  );
  if (mins < 60) return `${mins}m`;
  return `${Math.floor(mins / 60)}h ${mins % 60}m`;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, isGuest } = useAuthStore();
  const { data, isLoading } = useDashboard(user?.id ?? "");
  const [starting, setStarting] = useState(false);

  async function handleStartSuggested() {
    if (!user || !data.suggestedDay || !data.suggestedRoutine) return;
    setStarting(true);
    const { sessionId, error } = await startSession(
      data.suggestedDay.id,
      user.id,
      data.suggestedDay,
    );
    if (error || !sessionId) {
      toast.error(error ?? "Failed to start session");
    } else {
      navigate(`/session/${sessionId}`);
    }
    setStarting(false);
  }

  if (isGuest) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center gap-4">
        <div className="w-14 h-14 rounded-full bg-orange-500/10 flex items-center justify-center">
          <Flame size={28} className="text-orange-500" />
        </div>
        <div>
          <h2 className="text-xl font-bold mb-1">Sign in to get started</h2>
          <p className="text-muted-foreground text-sm">
            Create a free account to log workouts, track your progress, and
            build your routine.
          </p>
        </div>
        <Button
          onClick={() => navigate("/login")}
          className="w-full max-w-xs bg-orange-500 hover:bg-orange-600 text-white border-0"
        >
          Create free account
        </Button>
        <button
          onClick={() => navigate("/login")}
          className="text-sm text-muted-foreground underline underline-offset-2"
        >
          Already have an account? Sign in
        </button>
      </div>
    );
  }

  const {
    recentSessions,
    suggestedDay,
    suggestedRoutine,
    weeklyCount,
    streak,
  } = data;

  return (
    <PageWrapper>
      <QueryState isLoading={isLoading} error={null}>
        <>
          {/* Stats */}
          <div className="grid grid-cols-2 gap-3">
            <Card>
              <CardContent className="pt-4 pb-3 px-4">
                <div className="flex items-center gap-2 mb-1">
                  <Flame size={15} className="text-orange-500" />
                  <span className="text-xs text-muted-foreground">Streak</span>
                </div>
                <p className="text-2xl font-bold">{streak}</p>
                <p className="text-xs text-muted-foreground">days</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-4 pb-3 px-4">
                <div className="flex items-center gap-2 mb-1">
                  <Calendar size={15} className="text-blue-500" />
                  <span className="text-xs text-muted-foreground">
                    This week
                  </span>
                </div>
                <p className="text-2xl font-bold">{weeklyCount}</p>
                <p className="text-xs text-muted-foreground">workouts</p>
              </CardContent>
            </Card>
          </div>

          {/* Up next / In progress */}
          <div className="flex flex-col gap-2">
            <SectionHeader
              title={data.inProgressSession ? "In Progress" : "Up Next"}
            />
            {data.inProgressSession ? (
              <Card className="overflow-hidden border-primary/50">
                <CardContent className="px-4 py-4 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-sm">
                      {data.inProgressSession.dayName}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Session in progress
                    </p>
                  </div>
                  <Button
                    size="sm"
                    className="gap-1.5"
                    onClick={() =>
                      navigate(`/session/${data.inProgressSession!.id}`)
                    }
                  >
                    <Play size={13} />
                    Continue
                  </Button>
                </CardContent>
              </Card>
            ) : suggestedDay && suggestedRoutine ? (
              <Card className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="px-4 pt-4 pb-3">
                    <p className="text-xs text-muted-foreground mb-0.5">
                      {suggestedRoutine.name}
                    </p>
                    <h3 className="font-semibold text-base">
                      {suggestedDay.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      {suggestedDay.exercises.length} exercises
                    </p>
                  </div>
                  <div className="px-4 pb-3 flex flex-col gap-1">
                    {suggestedDay.exercises.slice(0, 3).map((de) => (
                      <div key={de.id} className="flex items-center gap-2">
                        <Dumbbell
                          size={12}
                          className="text-muted-foreground shrink-0"
                        />
                        <span className="text-xs text-muted-foreground">
                          {de.exercise.name} — {de.default_sets}×
                          {de.default_reps}
                        </span>
                      </div>
                    ))}
                    {suggestedDay.exercises.length > 3 && (
                      <p className="text-xs text-muted-foreground pl-4">
                        +{suggestedDay.exercises.length - 3} more
                      </p>
                    )}
                  </div>
                  <div className="border-t px-4 py-3">
                    <Button
                      className="w-full gap-2"
                      onClick={handleStartSuggested}
                      disabled={starting}
                    >
                      {starting ? (
                        <Loader2 size={14} className="animate-spin" />
                      ) : (
                        <Play size={14} />
                      )}
                      Start workout
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="px-4 py-5 flex flex-col items-center gap-3 text-center">
                  <p className="text-sm text-muted-foreground">
                    No routine set up yet. Copy a template to get started.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate("/routines")}
                  >
                    Browse routines
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Recent */}
          {recentSessions.length > 0 && (
            <div className="flex flex-col gap-2">
              <SectionHeader title="Recent" />
              {recentSessions.map((session) => {
                const duration = formatDuration(
                  session.started_at,
                  session.ended_at,
                );
                return (
                  <button
                    key={session.id}
                    onClick={() => navigate(`/session/${session.id}`)}
                    className="w-full text-left"
                  >
                    <Card>
                      <CardContent className="px-4 py-3 flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">
                            {session.routine_day?.name ?? "Workout"}
                          </p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-xs text-muted-foreground">
                              {formatDate(session.date)}
                            </span>
                            {duration && (
                              <>
                                <span className="text-xs text-muted-foreground">
                                  ·
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  {duration}
                                </span>
                              </>
                            )}
                            {session.set_count > 0 && (
                              <>
                                <span className="text-xs text-muted-foreground">
                                  ·
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  {session.set_count} sets
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                        <ChevronRight
                          size={16}
                          className="text-muted-foreground shrink-0"
                        />
                      </CardContent>
                    </Card>
                  </button>
                );
              })}
            </div>
          )}

          {/* Calendar */}
          <div className="flex flex-col gap-2">
            <SectionHeader title="This Month" />
            <Card>
              <CardContent className="px-4 pt-4 pb-3">
                <WorkoutCalendar userId={user!.id} currentStreak={streak} />
              </CardContent>
            </Card>
          </div>
        </>
      </QueryState>
    </PageWrapper>
  );
}
