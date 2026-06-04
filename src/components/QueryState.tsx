import { Loader2 } from "lucide-react";

interface Props {
  isLoading: boolean;
  error?: string | null;
  isEmpty?: boolean;
  emptyMessage?: string;
  children: React.ReactNode;
}

export default function QueryState({
  isLoading,
  error,
  isEmpty,
  emptyMessage = "Nothing here yet.",
  children,
}: Props) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 size={20} className="animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-20 px-4">
        <p className="text-sm text-destructive text-center">{error}</p>
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="flex items-center justify-center py-20 px-4">
        <p className="text-sm text-muted-foreground text-center">
          {emptyMessage}
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
