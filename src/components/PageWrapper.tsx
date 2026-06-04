import { cn } from "@/lib/utils";

interface Props {
  children: React.ReactNode;
  className?: string;
}

export default function PageWrapper({ children, className }: Props) {
  return (
    <div className={cn("px-4 pt-4 pb-6 flex flex-col gap-5", className)}>
      {children}
    </div>
  );
}
