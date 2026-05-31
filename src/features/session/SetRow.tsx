import { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SessionSet } from "./useSession";

interface Props {
  set: SessionSet;
  onComplete: (setId: string, reps: number, weight: number | null) => void;
}

export default function SetRow({ set, onComplete }: Props) {
  const [reps, setReps] = useState(String(set.reps ?? ""));
  const [weight, setWeight] = useState(String(set.weight ?? ""));

  function handleComplete() {
    const parsedReps = parseInt(reps);
    if (!parsedReps || parsedReps <= 0) return;
    const parsedWeight = weight ? parseFloat(weight) : null;
    onComplete(set.id, parsedReps, parsedWeight);
  }

  return (
    <div
      className={cn(
        "flex items-center gap-2 py-2 transition-opacity",
        set.is_completed && "opacity-40",
      )}
    >
      {/* Set number */}
      <span className="text-xs font-semibold text-muted-foreground w-6 shrink-0 text-center">
        {set.set_number}
      </span>

      {/* Weight input */}
      <div className="flex-1 relative">
        <input
          type="number"
          inputMode="decimal"
          placeholder="kg"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          disabled={set.is_completed}
          className={cn(
            "w-full border rounded-lg px-3 py-2 text-sm text-center bg-background",
            "focus:outline-none focus:ring-2 focus:ring-ring",
            "disabled:cursor-not-allowed",
          )}
        />
      </div>

      {/* Reps input */}
      <div className="flex-1 relative">
        <input
          type="number"
          inputMode="numeric"
          placeholder="reps"
          value={reps}
          onChange={(e) => setReps(e.target.value)}
          disabled={set.is_completed}
          className={cn(
            "w-full border rounded-lg px-3 py-2 text-sm text-center bg-background",
            "focus:outline-none focus:ring-2 focus:ring-ring",
            "disabled:cursor-not-allowed",
          )}
        />
      </div>

      {/* Complete button */}
      <button
        onClick={handleComplete}
        disabled={set.is_completed}
        className={cn(
          "w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors",
          set.is_completed
            ? "bg-primary border-primary text-primary-foreground"
            : "border-border hover:border-primary",
        )}
      >
        {set.is_completed && <Check size={14} />}
      </button>
    </div>
  );
}
