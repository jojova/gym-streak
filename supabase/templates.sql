-- ─────────────────────────────────────────
-- TEMPLATE ROUTINES SEED
-- ─────────────────────────────────────────

-- We need exercise IDs, so we use a CTE to reference them by name
with ex as (
  select id, name from exercises where is_custom = false
),

-- ─────────────────────────────────────────
-- ROUTINE 1: 4 Day Push / Pull / Legs
-- ─────────────────────────────────────────
r1 as (
  insert into routines (user_id, name, description, is_template)
  values (null, '4 Day Push / Pull / Legs', 'A classic 4 day split targeting push, pull, and leg movements with a dedicated arm day.', true)
  returning id
),
r1d1 as (
  insert into routine_days (routine_id, day_number, name)
  select id, 1, 'Push — Chest & Triceps' from r1
  returning id
),
r1d2 as (
  insert into routine_days (routine_id, day_number, name)
  select id, 2, 'Pull — Back & Biceps' from r1
  returning id
),
r1d3 as (
  insert into routine_days (routine_id, day_number, name)
  select id, 3, 'Legs & Glutes' from r1
  returning id
),
r1d4 as (
  insert into routine_days (routine_id, day_number, name)
  select id, 4, 'Arms & Shoulders' from r1
  returning id
),

-- Push day exercises
r1d1_ex as (
  insert into routine_day_exercises (routine_day_id, exercise_id, order_index, default_sets, default_reps, default_weight)
  select r1d1.id, ex.id,
    case ex.name
      when 'Barbell Bench Press'        then 1
      when 'Incline Dumbbell Bench Press' then 2
      when 'Cable Crossover'            then 3
      when 'Cable Pushdown'             then 4
      when 'Skull Crusher'              then 5
    end,
    case ex.name
      when 'Barbell Bench Press'        then 4
      when 'Incline Dumbbell Bench Press' then 3
      when 'Cable Crossover'            then 3
      when 'Cable Pushdown'             then 3
      when 'Skull Crusher'              then 3
    end,
    case ex.name
      when 'Barbell Bench Press'        then 8
      when 'Incline Dumbbell Bench Press' then 10
      when 'Cable Crossover'            then 12
      when 'Cable Pushdown'             then 12
      when 'Skull Crusher'              then 10
    end,
    null
  from r1d1, ex
  where ex.name in (
    'Barbell Bench Press', 'Incline Dumbbell Bench Press',
    'Cable Crossover', 'Cable Pushdown', 'Skull Crusher'
  )
),

-- Pull day exercises
r1d2_ex as (
  insert into routine_day_exercises (routine_day_id, exercise_id, order_index, default_sets, default_reps, default_weight)
  select r1d2.id, ex.id,
    case ex.name
      when 'Deadlift'                then 1
      when 'Lat Pulldown'            then 2
      when 'Seated Cable Row'        then 3
      when 'Barbell Curl'            then 4
      when 'Hammer Curl'             then 5
    end,
    case ex.name
      when 'Deadlift'                then 3
      when 'Lat Pulldown'            then 3
      when 'Seated Cable Row'        then 3
      when 'Barbell Curl'            then 3
      when 'Hammer Curl'             then 3
    end,
    case ex.name
      when 'Deadlift'                then 5
      when 'Lat Pulldown'            then 10
      when 'Seated Cable Row'        then 10
      when 'Barbell Curl'            then 10
      when 'Hammer Curl'             then 12
    end,
    null
  from r1d2, ex
  where ex.name in (
    'Deadlift', 'Lat Pulldown', 'Seated Cable Row',
    'Barbell Curl', 'Hammer Curl'
  )
),

-- Legs day exercises
r1d3_ex as (
  insert into routine_day_exercises (routine_day_id, exercise_id, order_index, default_sets, default_reps, default_weight)
  select r1d3.id, ex.id,
    case ex.name
      when 'Barbell Squat'           then 1
      when 'Leg Press'               then 2
      when 'Romanian Deadlift'       then 3
      when 'Leg Curl'                then 4
      when 'Calf Raise'              then 5
      when 'Hip Thrust'              then 6
    end,
    3,
    case ex.name
      when 'Barbell Squat'           then 8
      when 'Leg Press'               then 10
      when 'Romanian Deadlift'       then 10
      when 'Leg Curl'                then 12
      when 'Calf Raise'              then 15
      when 'Hip Thrust'              then 10
    end,
    null
  from r1d3, ex
  where ex.name in (
    'Barbell Squat', 'Leg Press', 'Romanian Deadlift',
    'Leg Curl', 'Calf Raise', 'Hip Thrust'
  )
),

-- Arms & Shoulders day exercises
r1d4_ex as (
  insert into routine_day_exercises (routine_day_id, exercise_id, order_index, default_sets, default_reps, default_weight)
  select r1d4.id, ex.id,
    case ex.name
      when 'Barbell Overhead Press'  then 1
      when 'Lateral Raise'           then 2
      when 'Dumbbell Curl'           then 3
      when 'Concentration Curl'      then 4
      when 'Overhead Tricep Extension' then 5
      when 'Tricep Dip'              then 6
    end,
    3,
    case ex.name
      when 'Barbell Overhead Press'  then 8
      when 'Lateral Raise'           then 15
      when 'Dumbbell Curl'           then 12
      when 'Concentration Curl'      then 12
      when 'Overhead Tricep Extension' then 12
      when 'Tricep Dip'              then 10
    end,
    null
  from r1d4, ex
  where ex.name in (
    'Barbell Overhead Press', 'Lateral Raise', 'Dumbbell Curl',
    'Concentration Curl', 'Overhead Tricep Extension', 'Tricep Dip'
  )
),

-- ─────────────────────────────────────────
-- ROUTINE 2: 3 Day Full Body
-- ─────────────────────────────────────────
r2 as (
  insert into routines (user_id, name, description, is_template)
  values (null, '3 Day Full Body', 'Hit every muscle group 3 times a week. Great for beginners and intermediate lifters.', true)
  returning id
),
r2d1 as (
  insert into routine_days (routine_id, day_number, name)
  select id, 1, 'Full Body A' from r2
  returning id
),
r2d2 as (
  insert into routine_days (routine_id, day_number, name)
  select id, 2, 'Full Body B' from r2
  returning id
),
r2d3 as (
  insert into routine_days (routine_id, day_number, name)
  select id, 3, 'Full Body C' from r2
  returning id
),
r2d1_ex as (
  insert into routine_day_exercises (routine_day_id, exercise_id, order_index, default_sets, default_reps, default_weight)
  select r2d1.id, ex.id,
    case ex.name
      when 'Barbell Squat'           then 1
      when 'Barbell Bench Press'     then 2
      when 'Barbell Row'             then 3
      when 'Barbell Overhead Press'  then 4
      when 'Plank'                   then 5
    end,
    3,
    case ex.name
      when 'Barbell Squat'           then 8
      when 'Barbell Bench Press'     then 8
      when 'Barbell Row'             then 8
      when 'Barbell Overhead Press'  then 8
      when 'Plank'                   then 1
    end,
    null
  from r2d1, ex
  where ex.name in (
    'Barbell Squat', 'Barbell Bench Press', 'Barbell Row',
    'Barbell Overhead Press', 'Plank'
  )
),
r2d2_ex as (
  insert into routine_day_exercises (routine_day_id, exercise_id, order_index, default_sets, default_reps, default_weight)
  select r2d2.id, ex.id,
    case ex.name
      when 'Deadlift'                then 1
      when 'Incline Dumbbell Bench Press' then 2
      when 'Lat Pulldown'            then 3
      when 'Dumbbell Shoulder Press' then 4
      when 'Leg Raise'               then 5
    end,
    3,
    case ex.name
      when 'Deadlift'                then 5
      when 'Incline Dumbbell Bench Press' then 10
      when 'Lat Pulldown'            then 10
      when 'Dumbbell Shoulder Press' then 10
      when 'Leg Raise'               then 15
    end,
    null
  from r2d2, ex
  where ex.name in (
    'Deadlift', 'Incline Dumbbell Bench Press', 'Lat Pulldown',
    'Dumbbell Shoulder Press', 'Leg Raise'
  )
),
r2d3_ex as (
  insert into routine_day_exercises (routine_day_id, exercise_id, order_index, default_sets, default_reps, default_weight)
  select r2d3.id, ex.id,
    case ex.name
      when 'Front Squat'             then 1
      when 'Dumbbell Bench Press'    then 2
      when 'Seated Cable Row'        then 3
      when 'Lateral Raise'           then 4
      when 'Russian Twist'           then 5
    end,
    3,
    case ex.name
      when 'Front Squat'             then 8
      when 'Dumbbell Bench Press'    then 10
      when 'Seated Cable Row'        then 10
      when 'Lateral Raise'           then 15
      when 'Russian Twist'           then 20
    end,
    null
  from r2d3, ex
  where ex.name in (
    'Front Squat', 'Dumbbell Bench Press', 'Seated Cable Row',
    'Lateral Raise', 'Russian Twist'
  )
),

-- ─────────────────────────────────────────
-- ROUTINE 3: 5 Day Bro Split
-- ─────────────────────────────────────────
r3 as (
  insert into routines (user_id, name, description, is_template)
  values (null, '5 Day Bro Split', 'One muscle group per day. Classic bodybuilding style split for maximum volume per muscle.', true)
  returning id
),
r3d1 as (
  insert into routine_days (routine_id, day_number, name)
  select id, 1, 'Chest' from r3
  returning id
),
r3d2 as (
  insert into routine_days (routine_id, day_number, name)
  select id, 2, 'Back' from r3
  returning id
),
r3d3 as (
  insert into routine_days (routine_id, day_number, name)
  select id, 3, 'Shoulders' from r3
  returning id
),
r3d4 as (
  insert into routine_days (routine_id, day_number, name)
  select id, 4, 'Arms' from r3
  returning id
),
r3d5 as (
  insert into routine_days (routine_id, day_number, name)
  select id, 5, 'Legs' from r3
  returning id
),
r3d1_ex as (
  insert into routine_day_exercises (routine_day_id, exercise_id, order_index, default_sets, default_reps, default_weight)
  select r3d1.id, ex.id,
    case ex.name
      when 'Barbell Bench Press'          then 1
      when 'Incline Barbell Bench Press'  then 2
      when 'Decline Barbell Bench Press'  then 3
      when 'Dumbbell Flyes'               then 4
      when 'Pec Deck Machine'             then 5
      when 'Cable Crossover'              then 6
    end,
    4,
    case ex.name
      when 'Barbell Bench Press'          then 8
      when 'Incline Barbell Bench Press'  then 10
      when 'Decline Barbell Bench Press'  then 10
      when 'Dumbbell Flyes'               then 12
      when 'Pec Deck Machine'             then 12
      when 'Cable Crossover'              then 15
    end,
    null
  from r3d1, ex
  where ex.name in (
    'Barbell Bench Press', 'Incline Barbell Bench Press',
    'Decline Barbell Bench Press', 'Dumbbell Flyes',
    'Pec Deck Machine', 'Cable Crossover'
  )
),
r3d2_ex as (
  insert into routine_day_exercises (routine_day_id, exercise_id, order_index, default_sets, default_reps, default_weight)
  select r3d2.id, ex.id,
    case ex.name
      when 'Deadlift'                then 1
      when 'Barbell Row'             then 2
      when 'Pull Up'                 then 3
      when 'Lat Pulldown'            then 4
      when 'Seated Cable Row'        then 5
      when 'Face Pull'               then 6
    end,
    4,
    case ex.name
      when 'Deadlift'                then 5
      when 'Barbell Row'             then 8
      when 'Pull Up'                 then 8
      when 'Lat Pulldown'            then 10
      when 'Seated Cable Row'        then 10
      when 'Face Pull'               then 15
    end,
    null
  from r3d2, ex
  where ex.name in (
    'Deadlift', 'Barbell Row', 'Pull Up',
    'Lat Pulldown', 'Seated Cable Row', 'Face Pull'
  )
),
r3d3_ex as (
  insert into routine_day_exercises (routine_day_id, exercise_id, order_index, default_sets, default_reps, default_weight)
  select r3d3.id, ex.id,
    case ex.name
      when 'Barbell Overhead Press'  then 1
      when 'Dumbbell Shoulder Press' then 2
      when 'Lateral Raise'           then 3
      when 'Front Raise'             then 4
      when 'Reverse Pec Deck'        then 5
      when 'Upright Row'             then 6
    end,
    4,
    case ex.name
      when 'Barbell Overhead Press'  then 8
      when 'Dumbbell Shoulder Press' then 10
      when 'Lateral Raise'           then 15
      when 'Front Raise'             then 12
      when 'Reverse Pec Deck'        then 15
      when 'Upright Row'             then 12
    end,
    null
  from r3d3, ex
  where ex.name in (
    'Barbell Overhead Press', 'Dumbbell Shoulder Press', 'Lateral Raise',
    'Front Raise', 'Reverse Pec Deck', 'Upright Row'
  )
),
r3d4_ex as (
  insert into routine_day_exercises (routine_day_id, exercise_id, order_index, default_sets, default_reps, default_weight)
  select r3d4.id, ex.id,
    case ex.name
      when 'Barbell Curl'                then 1
      when 'Incline Dumbbell Curl'       then 2
      when 'Concentration Curl'          then 3
      when 'Close Grip Bench Press'      then 4
      when 'Skull Crusher'               then 5
      when 'Cable Pushdown'              then 6
    end,
    4,
    case ex.name
      when 'Barbell Curl'                then 10
      when 'Incline Dumbbell Curl'       then 10
      when 'Concentration Curl'          then 12
      when 'Close Grip Bench Press'      then 8
      when 'Skull Crusher'               then 10
      when 'Cable Pushdown'              then 12
    end,
    null
  from r3d4, ex
  where ex.name in (
    'Barbell Curl', 'Incline Dumbbell Curl', 'Concentration Curl',
    'Close Grip Bench Press', 'Skull Crusher', 'Cable Pushdown'
  )
),
r3d5_ex as (
  insert into routine_day_exercises (routine_day_id, exercise_id, order_index, default_sets, default_reps, default_weight)
  select r3d5.id, ex.id,
    case ex.name
      when 'Barbell Squat'           then 1
      when 'Leg Press'               then 2
      when 'Romanian Deadlift'       then 3
      when 'Leg Curl'                then 4
      when 'Leg Extension'           then 5
      when 'Calf Raise'              then 6
    end,
    4,
    case ex.name
      when 'Barbell Squat'           then 8
      when 'Leg Press'               then 10
      when 'Romanian Deadlift'       then 10
      when 'Leg Curl'                then 12
      when 'Leg Extension'           then 12
      when 'Calf Raise'              then 15
    end,
    null
  from r3d5, ex
  where ex.name in (
    'Barbell Squat', 'Leg Press', 'Romanian Deadlift',
    'Leg Curl', 'Leg Extension', 'Calf Raise'
  )
)

select 'Templates seeded successfully' as result;