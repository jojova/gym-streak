import { useNavigate } from "react-router-dom";
import {
  Flame,
  Dumbbell,
  BarChart2,
  ListChecks,
  Timer,
  Trophy,
  ChevronRight,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AppHeader from "@/components/AppHeader";

const features = [
  {
    icon: ListChecks,
    title: "Smart Routines",
    description: "Pre-built splits or build your own.",
  },
  {
    icon: Dumbbell,
    title: "Set Logging",
    description: "Log weight and reps set by set.",
  },
  {
    icon: Timer,
    title: "Rest Timer",
    description: "Auto-starts after every set.",
  },
  {
    icon: Trophy,
    title: "Personal Records",
    description: "PRs tracked automatically.",
  },
  {
    icon: BarChart2,
    title: "Progress History",
    description: "Streaks and consistency at a glance.",
  },
  {
    icon: Zap,
    title: "Works Offline",
    description: "Guest mode, no sign up needed.",
  },
];

const stats = [
  { value: "3", label: "Templates" },
  { value: "74+", label: "Exercises" },
  { value: "100%", label: "Free" },
];

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="h-screen max-w-md mx-auto flex flex-col">
      <AppHeader
        onLogoClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        isGuest
        hideLogo
      />

      <div className="flex-1 overflow-y-auto">
        {/* Hero */}
        <section className="flex flex-col px-4 pt-10 pb-8">
          {/* App name prominent in hero */}
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center">
              <Flame size={20} className="text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight">GymStreak</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight leading-tight mb-4">
            Track every rep.
            <br />
            <span className="text-orange-500">Own</span> your progress.
          </h1>
          <p className="text-muted-foreground text-sm leading-relaxed mb-8">
            A gym tracker built for simplicity. Log workouts in seconds, see
            your gains over time. No clutter, no subscriptions.
          </p>

          <div className="flex flex-col gap-2.5">
            <Button
              size="lg"
              className="w-full gap-2 bg-orange-500 hover:bg-orange-600 text-white border-0 font-semibold"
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

        {/* Stats row */}
        <section className="mx-4 mb-8 grid grid-cols-3 divide-x divide-border border rounded-2xl overflow-hidden">
          {stats.map(({ value, label }) => (
            <div
              key={label}
              className="flex flex-col items-center py-4 gap-0.5 bg-card"
            >
              <span className="text-xl font-bold">{value}</span>
              <span className="text-xs text-muted-foreground">{label}</span>
            </div>
          ))}
        </section>

        {/* Features */}
        <section className="px-4 pb-8">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            Everything you need
          </p>
          <div className="grid grid-cols-2 gap-3">
            {features.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="bg-card border rounded-2xl p-4 flex flex-col gap-2"
              >
                <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center">
                  <Icon size={15} className="text-orange-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-0.5">{title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="border-t px-4 py-8 flex flex-col gap-3">
          <p className="text-sm font-medium text-center">
            Ready to start tracking?
          </p>
          <Button
            size="lg"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white border-0 font-semibold"
            onClick={() => navigate("/login")}
          >
            Create free account
          </Button>
          <p className="text-xs text-center text-muted-foreground">
            No credit card required · Free forever
          </p>
        </section>
      </div>
    </div>
  );
}
