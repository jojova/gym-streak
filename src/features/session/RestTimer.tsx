import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  seconds: number;
  onDismiss: () => void;
}

export default function RestTimer({ seconds, onDismiss }: Props) {
  const [remaining, setRemaining] = useState(seconds);

  useEffect(() => {
    if (remaining <= 0) {
      onDismiss();
      return;
    }
    const t = setTimeout(() => setRemaining((r) => r - 1), 1000);
    return () => clearTimeout(t);
  }, [remaining, onDismiss]);

  const pct = (remaining / seconds) * 100;

  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-sm z-20">
      <div className="bg-primary text-primary-foreground rounded-2xl px-4 py-3 shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">Rest</span>
          <button onClick={onDismiss}>
            <X size={16} />
          </button>
        </div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-3xl font-bold tabular-nums">{remaining}s</span>
          <Button
            size="sm"
            variant="secondary"
            onClick={onDismiss}
            className="text-xs"
          >
            Skip
          </Button>
        </div>
        <div className="w-full bg-primary-foreground/20 rounded-full h-1.5">
          <div
            className="bg-primary-foreground rounded-full h-1.5 transition-all duration-1000"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  );
}
