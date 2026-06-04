import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { Flame, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/store/authStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Mode = "signin" | "signup";

export default function Login() {
  const navigate = useNavigate();
  const { user, isLoading } = useAuthStore();

  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Already logged in — send to dashboard
  if (!isLoading && user) {
    return <Navigate to="/dashboard" replace />;
  }

  async function handleSubmit() {
    setError(null);
    setSuccessMsg(null);
    setSubmitting(true);

    if (!email || !password) {
      setError("Please enter your email and password.");
      setSubmitting(false);
      return;
    }

    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        setError(error.message);
      } else {
        navigate("/dashboard");
      }
    } else {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) {
        setError(error.message);
      } else {
        setSuccessMsg(
          "Account created! Check your email to confirm your account, then sign in.",
        );
        setMode("signin");
      }
    }

    setSubmitting(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") handleSubmit();
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-background">
      {/* Logo */}
      <div
        onClick={() => navigate("/")}
        className="flex items-center gap-2 mb-8"
      >
        <Flame size={28} className="text-orange-500" />
        <span className="text-2xl font-bold tracking-tight">GymStreak</span>
      </div>

      <Card className="w-full max-w-sm">
        <CardHeader className="pb-4">
          <CardTitle>
            {mode === "signin" ? "Welcome back" : "Create account"}
          </CardTitle>
          <CardDescription>
            {mode === "signin"
              ? "Sign in to sync your workouts across devices."
              : "Start tracking your workouts today."}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          {/* Error */}
          {error && (
            <p className="text-sm text-destructive bg-destructive/10 px-3 py-2 rounded-md">
              {error}
            </p>
          )}

          {/* Success */}
          {successMsg && (
            <p className="text-sm text-green-600 bg-green-50 px-3 py-2 rounded-md">
              {successMsg}
            </p>
          )}

          {/* Fields */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="email"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete={
                mode === "signin" ? "current-password" : "new-password"
              }
            />
          </div>

          {/* Submit */}
          <Button
            onClick={handleSubmit}
            disabled={submitting}
            className="w-full mt-1"
          >
            {submitting && <Loader2 size={14} className="animate-spin mr-2" />}
            {mode === "signin" ? "Sign in" : "Create account"}
          </Button>

          {/* Toggle mode */}
          <p className="text-center text-sm text-muted-foreground">
            {mode === "signin"
              ? "Don't have an account?"
              : "Already have an account?"}{" "}
            <button
              className="text-foreground font-medium underline underline-offset-2"
              onClick={() => {
                setMode(mode === "signin" ? "signup" : "signin");
                setError(null);
                setSuccessMsg(null);
              }}
            >
              {mode === "signin" ? "Sign up" : "Sign in"}
            </button>
          </p>

          {/* Divider */}
          <div className="flex items-center gap-2">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground">or</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Guest */}
          <Button
            variant="outline"
            className="w-full"
            onClick={() => navigate("/routines")}
          >
            Explore routines without signing in
          </Button>

          {mode === "signup" && (
            <p className="text-xs text-muted-foreground text-center">
              Guest data stays on this device. Sign in to sync across devices.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
