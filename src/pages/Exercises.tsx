import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import ExerciseList from "@/features/exercises/ExerciseList";
import { useExercises } from "@/features/exercises/useExercises";
import QueryState from "@/components/QueryState";
import PageHeader from "@/components/PageHeader";
import type { ExerciseCategory } from "@/types/database";

const CATEGORIES: { value: ExerciseCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "chest", label: "Chest" },
  { value: "back", label: "Back" },
  { value: "shoulders", label: "Shoulders" },
  { value: "biceps", label: "Biceps" },
  { value: "triceps", label: "Triceps" },
  { value: "forearms", label: "Forearms" },
  { value: "legs", label: "Legs" },
  { value: "glutes", label: "Glutes" },
  { value: "core", label: "Core" },
  { value: "cardio", label: "Cardio" },
  { value: "other", label: "Other" },
];

export default function Exercises() {
  const { exercises, isLoading, error } = useExercises();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<
    ExerciseCategory | "all"
  >("all");

  const filtered = useMemo(() => {
    return exercises.filter((e) => {
      const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory =
        activeCategory === "all" || e.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [exercises, search, activeCategory]);

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-4 pb-2 flex flex-col gap-3">
        <PageHeader title="Exercises" />

        <div className="relative">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            placeholder="Search exercises..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8"
          />
        </div>

        <div
          className="flex gap-2 pb-1 overflow-x-auto"
          style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-colors border ${
                activeCategory === cat.value
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-muted-foreground border-border hover:text-foreground"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <QueryState
          isLoading={isLoading}
          error={error}
          isEmpty={filtered.length === 0}
          emptyMessage="No exercises found."
        >
          <ExerciseList exercises={filtered} />
        </QueryState>
      </div>
    </div>
  );
}
