import { Flame } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  size?: number;
  className?: string;
}

export default function AppLogo({ size = 20, className }: Props) {
  return (
    <div
      className={cn(
        "bg-orange-500/15 flex items-center justify-center shrink-0",
        className,
      )}
      style={{
        width: size * 1.8,
        height: size * 1.8,
        borderRadius: size * 0.4,
      }}
    >
      <Flame size={size} className="text-orange-500" />
    </div>
  );
}
