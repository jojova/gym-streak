import { useNavigate } from "react-router-dom";
import {
  Flame,
  Dumbbell,
  BarChart2,
  ListChecks,
  Timer,
  Trophy,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: ListChecks,
    title: "Smart Routines",
    description:
      "Pre-built splits or your own. The app remembers where you left off.",
  },
  {
    icon: Dumbbell,
    title: "Set by Set Logging",
    description: "Log each set as you go. Weight, reps, done. No friction.",
  },
  {
    icon: Timer,
    title: "Rest Timer",
    description: "Auto-starts after every set. Stay focused between sets.",
  },
  {
    icon: Trophy,
    title: "Personal Records",
    description: "PRs tracked automatically. Know when you beat your best.",
  },
  {
    icon: BarChart2,
    title: "Progress Tracking",
    description: "Workout history, streaks, and consistency at a glance.",
  },
];

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen max-w-md mx-auto flex flex-col bg-background">
      {/* Header */}
      <header className="px-4 py-3 flex items-center justify-between border-b">
        <div className="flex items-center gap-2">
          <Flame size={20} className="text-orange-500" />
          <span className="font-semibold text-base tracking-tight">
            Gym Streak
          </span>
        </div>
        <button
          onClick={() => navigate("/login")}
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Sign in
        </button>
      </header>

      {/* Hero */}
      <section className="flex flex-col px-4 pt-12 pb-8">
        <div className="w-14 h-14 rounded-2xl bg-orange-500/10 flex items-center justify-center mb-5">
          <Flame size={28} className="text-orange-500" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight leading-tight mb-3">
          Track every rep.
          <br />
          Own your progress.
        </h1>
        <p className="text-muted-foreground text-sm mb-8 leading-relaxed">
          A gym tracker built for simplicity. Log workouts in seconds, see your
          progress over time.
        </p>
        <div className="flex flex-col gap-2.5">
          <Button
            size="lg"
            className="w-full gap-2 bg-orange-500 hover:bg-orange-600 text-white border-0"
            onClick={() => navigate("/login")}
          >
            Get started free
            <ChevronRight size={16} />
          </Button>
          <Button
            size="lg"
            variant="ghost"
            className="w-full text-muted-foreground"
            onClick={() => navigate("/dashboard")}
          >
            Continue as guest
          </Button>
        </div>
      </section>

      {/* Divider */}
      <div className="mx-4 border-t" />

      {/* Features */}
      <section className="flex flex-col px-4 py-8 gap-6">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Everything you need
        </p>
        {features.map(({ icon: Icon, title, description }) => (
          <div key={title} className="flex gap-3 items-start">
            <div className="w-9 h-9 rounded-xl bg-orange-500/10 flex items-center justify-center shrink-0 mt-0.5">
              <Icon size={16} className="text-orange-500" />
            </div>
            <div className="flex flex-col gap-0.5">
              <h3 className="font-semibold text-sm">{title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {description}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* Bottom CTA */}
      <section className="mt-auto px-4 py-8 border-t flex flex-col gap-3">
        <Button
          size="lg"
          className="w-full bg-orange-500 hover:bg-orange-600 text-white border-0"
          onClick={() => navigate("/login")}
        >
          Create free account
        </Button>
        <p className="text-xs text-center text-muted-foreground">
          No credit card required. Free forever.
        </p>
      </section>
    </div>
  );
}
