-- ─────────────────────────────────────────
-- EXERCISE LIBRARY SEED
-- ─────────────────────────────────────────
insert into exercises (name, category, equipment, is_custom) values

-- CHEST
('Barbell Bench Press', 'chest', 'barbell', false),
('Incline Barbell Bench Press', 'chest', 'barbell', false),
('Decline Barbell Bench Press', 'chest', 'barbell', false),
('Dumbbell Bench Press', 'chest', 'dumbbell', false),
('Incline Dumbbell Bench Press', 'chest', 'dumbbell', false),
('Dumbbell Flyes', 'chest', 'dumbbell', false),
('Cable Crossover', 'chest', 'cable', false),
('Chest Dip', 'chest', 'bodyweight', false),
('Push Up', 'chest', 'bodyweight', false),
('Pec Deck Machine', 'chest', 'machine', false),

-- BACK
('Deadlift', 'back', 'barbell', false),
('Barbell Row', 'back', 'barbell', false),
('Pull Up', 'back', 'bodyweight', false),
('Lat Pulldown', 'back', 'machine', false),
('Seated Cable Row', 'back', 'cable', false),
('Single Arm Dumbbell Row', 'back', 'dumbbell', false),
('T-Bar Row', 'back', 'barbell', false),
('Face Pull', 'back', 'cable', false),
('Hyperextension', 'back', 'bodyweight', false),
('Shrugs', 'back', 'barbell', false),

-- SHOULDERS
('Barbell Overhead Press', 'shoulders', 'barbell', false),
('Dumbbell Shoulder Press', 'shoulders', 'dumbbell', false),
('Lateral Raise', 'shoulders', 'dumbbell', false),
('Front Raise', 'shoulders', 'dumbbell', false),
('Reverse Pec Deck', 'shoulders', 'machine', false),
('Arnold Press', 'shoulders', 'dumbbell', false),
('Cable Lateral Raise', 'shoulders', 'cable', false),
('Upright Row', 'shoulders', 'barbell', false),

-- BICEPS
('Barbell Curl', 'biceps', 'barbell', false),
('Dumbbell Curl', 'biceps', 'dumbbell', false),
('Hammer Curl', 'biceps', 'dumbbell', false),
('Incline Dumbbell Curl', 'biceps', 'dumbbell', false),
('Concentration Curl', 'biceps', 'dumbbell', false),
('Cable Curl', 'biceps', 'cable', false),
('Preacher Curl', 'biceps', 'machine', false),
('Spider Curl', 'biceps', 'dumbbell', false),

-- TRICEPS
('Close Grip Bench Press', 'triceps', 'barbell', false),
('Tricep Dip', 'triceps', 'bodyweight', false),
('Skull Crusher', 'triceps', 'barbell', false),
('Cable Pushdown', 'triceps', 'cable', false),
('Overhead Tricep Extension', 'triceps', 'dumbbell', false),
('Kickback', 'triceps', 'dumbbell', false),
('Diamond Push Up', 'triceps', 'bodyweight', false),

-- FOREARMS
('Wrist Curl', 'forearms', 'barbell', false),
('Reverse Wrist Curl', 'forearms', 'barbell', false),
('Farmers Walk', 'forearms', 'dumbbell', false),
('Dead Hang', 'forearms', 'bodyweight', false),

-- LEGS
('Barbell Squat', 'legs', 'barbell', false),
('Front Squat', 'legs', 'barbell', false),
('Leg Press', 'legs', 'machine', false),
('Romanian Deadlift', 'legs', 'barbell', false),
('Leg Curl', 'legs', 'machine', false),
('Leg Extension', 'legs', 'machine', false),
('Walking Lunge', 'legs', 'dumbbell', false),
('Bulgarian Split Squat', 'legs', 'dumbbell', false),
('Hack Squat', 'legs', 'machine', false),
('Calf Raise', 'legs', 'machine', false),
('Seated Calf Raise', 'legs', 'machine', false),

-- GLUTES
('Hip Thrust', 'glutes', 'barbell', false),
('Cable Kickback', 'glutes', 'cable', false),
('Sumo Deadlift', 'glutes', 'barbell', false),
('Glute Bridge', 'glutes', 'bodyweight', false),

-- CORE
('Plank', 'core', 'bodyweight', false),
('Crunch', 'core', 'bodyweight', false),
('Leg Raise', 'core', 'bodyweight', false),
('Russian Twist', 'core', 'bodyweight', false),
('Cable Crunch', 'core', 'cable', false),
('Ab Wheel Rollout', 'core', 'other', false),
('Hanging Knee Raise', 'core', 'bodyweight', false),

-- CARDIO
('Treadmill Run', 'cardio', null, false),
('Stationary Bike', 'cardio', null, false),
('Rowing Machine', 'cardio', null, false),
('Jump Rope', 'cardio', 'other', false),
('Stair Climber', 'cardio', null, false);