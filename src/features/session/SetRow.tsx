import { useState } from "react";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SessionSet } from "./useSession";

interface Props {
  set: SessionSet;
  onComplete: (setId: string, reps: number, weight: number | null) => void;
  onUncomplete: (setId: string) => void;
  onDelete: (setId: string) => void;
}

export default function SetRow({
  set,
  onComplete,
  onUncomplete,
  onDelete,
}: Props) {
  const [reps, setReps] = useState(String(set.reps ?? ""));
  const [weight, setWeight] = useState(String(set.weight ?? ""));

  function handleCheckClick() {
    if (set.is_completed) {
      onUncomplete(set.id);
    } else {
      const parsedReps = parseInt(reps);
      if (!parsedReps || parsedReps <= 0) return;
      const parsedWeight = weight ? parseFloat(weight) : null;
      onComplete(set.id, parsedReps, parsedWeight);
    }
  }

  return (
    <div className="flex items-center gap-2 py-2">
      <span className="text-xs font-semibold text-muted-foreground w-6 shrink-0 text-center">
        {set.set_number}
      </span>

      <div className="flex-1">
        <input
          type="number"
          inputMode="decimal"
          placeholder="kg"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          className={cn(
            "w-full border rounded-lg px-3 py-2 text-sm text-center bg-background",
            "focus:outline-none focus:ring-2 focus:ring-ring",
            set.is_completed && "border-primary/40 bg-primary/5",
          )}
        />
      </div>

      <div className="flex-1">
        <input
          type="number"
          inputMode="numeric"
          placeholder="reps"
          value={reps}
          onChange={(e) => setReps(e.target.value)}
          className={cn(
            "w-full border rounded-lg px-3 py-2 text-sm text-center bg-background",
            "focus:outline-none focus:ring-2 focus:ring-ring",
            set.is_completed && "border-primary/40 bg-primary/5",
          )}
        />
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <button
          onClick={handleCheckClick}
          className={cn(
            "w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors",
            set.is_completed
              ? "bg-primary border-primary text-primary-foreground"
              : "border-border hover:border-primary",
          )}
        >
          {set.is_completed && <Check size={14} />}
        </button>

        <button
          onClick={() => onDelete(set.id)}
          className="w-6 h-6 flex items-center justify-center text-muted-foreground hover:text-destructive transition-colors"
        >
          <X size={13} />
        </button>
      </div>
    </div>
  );
}
