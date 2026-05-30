import { Badge } from "@/components/ui/badge";
import type { Exercise, ExerciseCategory } from "@/types/database";

const CATEGORY_LABELS: Record<ExerciseCategory, string> = {
  chest: "Chest",
  back: "Back",
  shoulders: "Shoulders",
  biceps: "Biceps",
  triceps: "Triceps",
  forearms: "Forearms",
  legs: "Legs",
  glutes: "Glutes",
  core: "Core",
  cardio: "Cardio",
  other: "Other",
};

const CATEGORY_ORDER: ExerciseCategory[] = [
  "chest",
  "back",
  "shoulders",
  "biceps",
  "triceps",
  "forearms",
  "legs",
  "glutes",
  "core",
  "cardio",
  "other",
];

interface Props {
  exercises: Exercise[];
}

export default function ExerciseList({ exercises }: Props) {
  // Group by category
  const grouped = CATEGORY_ORDER.reduce<Record<string, Exercise[]>>(
    (acc, cat) => {
      const items = exercises.filter((e) => e.category === cat);
      if (items.length > 0) acc[cat] = items;
      return acc;
    },
    {},
  );

  if (exercises.length === 0) {
    return (
      <p className="text-center text-muted-foreground text-sm py-12">
        No exercises found.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {Object.entries(grouped).map(([category, items]) => (
        <div key={category}>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground px-4 mb-2">
            {CATEGORY_LABELS[category as ExerciseCategory]}
          </h3>
          <div className="flex flex-col divide-y">
            {items.map((exercise) => (
              <div
                key={exercise.id}
                className="flex items-center justify-between px-4 py-3"
              >
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{exercise.name}</span>
                  {exercise.equipment && (
                    <span className="text-xs text-muted-foreground capitalize">
                      {exercise.equipment}
                    </span>
                  )}
                </div>
                {exercise.is_custom && (
                  <Badge variant="secondary" className="text-xs">
                    Custom
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
