/* ===========================================================
   FITFORGE — EXERCISE DATABASE
   Every exercise is tagged so the engine in app.js can filter
   by: style (bodybuilding/calisthenics), muscle group, level,
   equipment on hand, and injuries to avoid.
   =========================================================== */

const EXERCISES = [
  // ---------------- CHEST ----------------
  { name: "Flat Barbell Bench Press", style: ["bodybuilding"], muscle: "chest", level: "intermediate", equipment: ["barbell", "bench"], avoid: ["shoulder", "wrist"], sets: 4, repsHyp: "8-12", repsStr: "4-6", repsEnd: "15-20" },
  { name: "Dumbbell Bench Press", style: ["bodybuilding"], muscle: "chest", level: "beginner", equipment: ["dumbbell", "bench"], avoid: ["shoulder", "wrist"], sets: 3, repsHyp: "8-12", repsStr: "5-6", repsEnd: "15-20" },
  { name: "Incline Dumbbell Press", style: ["bodybuilding"], muscle: "chest", level: "intermediate", equipment: ["dumbbell", "bench"], avoid: ["shoulder"], sets: 3, repsHyp: "8-12", repsStr: "5-6", repsEnd: "15-20" },
  { name: "Dumbbell Flyes", style: ["bodybuilding"], muscle: "chest", level: "intermediate", equipment: ["dumbbell", "bench"], avoid: ["shoulder"], sets: 3, repsHyp: "10-15", repsStr: "10-12", repsEnd: "15-20" },
  { name: "Weighted Dips", style: ["bodybuilding"], muscle: "chest", level: "advanced", equipment: ["dip bar"], avoid: ["shoulder", "elbow"], sets: 4, repsHyp: "8-12", repsStr: "5-6", repsEnd: "12-15" },
  { name: "Cable Chest Fly", style: ["bodybuilding"], muscle: "chest", level: "intermediate", equipment: ["cable"], avoid: ["shoulder"], sets: 3, repsHyp: "10-15", repsStr: "10-12", repsEnd: "15-20" },
  { name: "Knee Push-ups", style: ["calisthenics"], muscle: "chest", level: "beginner", equipment: ["none"], avoid: ["wrist"], sets: 3, repsHyp: "10-15", repsStr: "8-10", repsEnd: "20-25" },
  { name: "Standard Push-ups", style: ["calisthenics"], muscle: "chest", level: "beginner", equipment: ["none"], avoid: ["wrist", "shoulder"], sets: 3, repsHyp: "10-15", repsStr: "6-10", repsEnd: "20-25" },
  { name: "Wide Push-ups", style: ["calisthenics"], muscle: "chest", level: "intermediate", equipment: ["none"], avoid: ["wrist", "shoulder"], sets: 3, repsHyp: "10-15", repsStr: "8-10", repsEnd: "20-25" },
  { name: "Decline Push-ups", style: ["calisthenics"], muscle: "chest", level: "intermediate", equipment: ["none"], avoid: ["wrist", "shoulder"], sets: 3, repsHyp: "8-12", repsStr: "6-10", repsEnd: "15-20" },
  { name: "Archer Push-ups", style: ["calisthenics"], muscle: "chest", level: "advanced", equipment: ["none"], avoid: ["wrist", "shoulder", "elbow"], sets: 4, repsHyp: "6-10", repsStr: "5-8", repsEnd: "10-15" },
  { name: "Ring / Bar Dips", style: ["calisthenics"], muscle: "chest", level: "advanced", equipment: ["dip bar"], avoid: ["shoulder", "elbow"], sets: 4, repsHyp: "8-12", repsStr: "5-8", repsEnd: "12-15" },

  // ---------------- BACK ----------------
  { name: "Deadlift", style: ["bodybuilding"], muscle: "back", level: "advanced", equipment: ["barbell"], avoid: ["lower_back", "wrist"], sets: 4, repsHyp: "6-8", repsStr: "3-5", repsEnd: "12-15" },
  { name: "Barbell Bent-over Row", style: ["bodybuilding"], muscle: "back", level: "intermediate", equipment: ["barbell"], avoid: ["lower_back"], sets: 4, repsHyp: "8-12", repsStr: "5-6", repsEnd: "15-20" },
  { name: "Dumbbell Single-arm Row", style: ["bodybuilding"], muscle: "back", level: "beginner", equipment: ["dumbbell", "bench"], avoid: ["lower_back", "shoulder"], sets: 3, repsHyp: "8-12", repsStr: "6-8", repsEnd: "15-20" },
  { name: "Lat Pulldown", style: ["bodybuilding"], muscle: "back", level: "beginner", equipment: ["cable"], avoid: ["shoulder"], sets: 3, repsHyp: "8-12", repsStr: "6-8", repsEnd: "15-20" },
  { name: "Seated Cable Row", style: ["bodybuilding"], muscle: "back", level: "beginner", equipment: ["cable"], avoid: ["lower_back"], sets: 3, repsHyp: "8-12", repsStr: "6-8", repsEnd: "15-20" },
  { name: "T-Bar Row", style: ["bodybuilding"], muscle: "back", level: "intermediate", equipment: ["barbell"], avoid: ["lower_back"], sets: 3, repsHyp: "8-12", repsStr: "6-8", repsEnd: "15-20" },
  { name: "Superman Hold", style: ["calisthenics"], muscle: "back", level: "beginner", equipment: ["none"], avoid: ["lower_back"], sets: 3, repsHyp: "12-15", repsStr: "10-12", repsEnd: "15-20" },
  { name: "Reverse Snow Angels", style: ["calisthenics"], muscle: "back", level: "beginner", equipment: ["none"], avoid: ["shoulder"], sets: 3, repsHyp: "12-15", repsStr: "10-12", repsEnd: "15-20" },
  { name: "Inverted Rows (bar/table)", style: ["calisthenics"], muscle: "back", level: "beginner", equipment: ["pull-up bar"], avoid: ["shoulder"], sets: 3, repsHyp: "10-15", repsStr: "8-10", repsEnd: "15-20" },
  { name: "Assisted / Band Pull-ups", style: ["calisthenics"], muscle: "back", level: "beginner", equipment: ["pull-up bar", "resistance band"], avoid: ["shoulder", "elbow"], sets: 3, repsHyp: "6-10", repsStr: "5-8", repsEnd: "10-15" },
  { name: "Pull-ups", style: ["calisthenics"], muscle: "back", level: "intermediate", equipment: ["pull-up bar"], avoid: ["shoulder", "elbow"], sets: 4, repsHyp: "6-10", repsStr: "4-6", repsEnd: "10-15" },
  { name: "Chin-ups", style: ["calisthenics"], muscle: "back", level: "intermediate", equipment: ["pull-up bar"], avoid: ["shoulder", "elbow"], sets: 4, repsHyp: "6-10", repsStr: "4-6", repsEnd: "10-15" },
  { name: "Archer Pull-ups", style: ["calisthenics"], muscle: "back", level: "advanced", equipment: ["pull-up bar"], avoid: ["shoulder", "elbow"], sets: 4, repsHyp: "4-8", repsStr: "3-5", repsEnd: "8-10" },
  { name: "Muscle-up", style: ["calisthenics"], muscle: "back", level: "advanced", equipment: ["pull-up bar"], avoid: ["shoulder", "elbow", "wrist"], sets: 4, repsHyp: "3-6", repsStr: "3-5", repsEnd: "5-8" },

  // ---------------- LEGS ----------------
  { name: "Barbell Back Squat", style: ["bodybuilding"], muscle: "legs", level: "intermediate", equipment: ["barbell"], avoid: ["knee", "lower_back"], sets: 4, repsHyp: "8-12", repsStr: "4-6", repsEnd: "15-20" },
  { name: "Goblet Squat", style: ["bodybuilding"], muscle: "legs", level: "beginner", equipment: ["dumbbell"], avoid: ["knee"], sets: 3, repsHyp: "10-15", repsStr: "8-10", repsEnd: "15-20" },
  { name: "Leg Press", style: ["bodybuilding"], muscle: "legs", level: "beginner", equipment: ["machine"], avoid: ["knee"], sets: 3, repsHyp: "10-15", repsStr: "6-8", repsEnd: "15-20" },
  { name: "Romanian Deadlift", style: ["bodybuilding"], muscle: "legs", level: "intermediate", equipment: ["barbell", "dumbbell"], avoid: ["lower_back"], sets: 3, repsHyp: "8-12", repsStr: "5-6", repsEnd: "15-20" },
  { name: "Walking Lunges", style: ["bodybuilding"], muscle: "legs", level: "beginner", equipment: ["dumbbell"], avoid: ["knee"], sets: 3, repsHyp: "10-12 per leg", repsStr: "8 per leg", repsEnd: "15-20 per leg" },
  { name: "Leg Extension", style: ["bodybuilding"], muscle: "legs", level: "beginner", equipment: ["machine"], avoid: ["knee"], sets: 3, repsHyp: "12-15", repsStr: "10-12", repsEnd: "15-20" },
  { name: "Calf Raise (weighted)", style: ["bodybuilding"], muscle: "legs", level: "beginner", equipment: ["dumbbell", "machine"], avoid: [], sets: 4, repsHyp: "12-15", repsStr: "8-10", repsEnd: "20-25" },
  { name: "Bodyweight Squats", style: ["calisthenics"], muscle: "legs", level: "beginner", equipment: ["none"], avoid: ["knee"], sets: 3, repsHyp: "15-20", repsStr: "12-15", repsEnd: "25-30" },
  { name: "Bulgarian Split Squat", style: ["calisthenics"], muscle: "legs", level: "intermediate", equipment: ["bench"], avoid: ["knee"], sets: 3, repsHyp: "10-12 per leg", repsStr: "8 per leg", repsEnd: "15-20 per leg" },
  { name: "Jump Squats", style: ["calisthenics"], muscle: "legs", level: "intermediate", equipment: ["none"], avoid: ["knee"], sets: 3, repsHyp: "12-15", repsStr: "8-10", repsEnd: "20-25" },
  { name: "Pistol Squat Progression", style: ["calisthenics"], muscle: "legs", level: "advanced", equipment: ["none"], avoid: ["knee"], sets: 4, repsHyp: "5-8 per leg", repsStr: "3-5 per leg", repsEnd: "10-12 per leg" },
  { name: "Single-leg Calf Raise", style: ["calisthenics"], muscle: "legs", level: "beginner", equipment: ["none"], avoid: [], sets: 3, repsHyp: "15-20 per leg", repsStr: "10-12 per leg", repsEnd: "20-25 per leg" },

  // ---------------- SHOULDERS ----------------
  { name: "Overhead Barbell Press", style: ["bodybuilding"], muscle: "shoulders", level: "intermediate", equipment: ["barbell"], avoid: ["shoulder", "lower_back"], sets: 4, repsHyp: "8-12", repsStr: "4-6", repsEnd: "15-20" },
  { name: "Seated Dumbbell Press", style: ["bodybuilding"], muscle: "shoulders", level: "beginner", equipment: ["dumbbell", "bench"], avoid: ["shoulder"], sets: 3, repsHyp: "8-12", repsStr: "6-8", repsEnd: "15-20" },
  { name: "Lateral Raise", style: ["bodybuilding"], muscle: "shoulders", level: "beginner", equipment: ["dumbbell"], avoid: ["shoulder"], sets: 3, repsHyp: "12-15", repsStr: "10-12", repsEnd: "15-20" },
  { name: "Rear Delt Fly", style: ["bodybuilding"], muscle: "shoulders", level: "beginner", equipment: ["dumbbell"], avoid: ["shoulder"], sets: 3, repsHyp: "12-15", repsStr: "10-12", repsEnd: "15-20" },
  { name: "Face Pull", style: ["bodybuilding"], muscle: "shoulders", level: "intermediate", equipment: ["cable", "resistance band"], avoid: ["shoulder"], sets: 3, repsHyp: "12-15", repsStr: "10-12", repsEnd: "15-20" },
  { name: "Pike Push-ups", style: ["calisthenics"], muscle: "shoulders", level: "intermediate", equipment: ["none"], avoid: ["shoulder", "wrist"], sets: 3, repsHyp: "8-12", repsStr: "6-8", repsEnd: "15-20" },
  { name: "Wall Handstand Hold", style: ["calisthenics"], muscle: "shoulders", level: "advanced", equipment: ["none"], avoid: ["shoulder", "wrist"], sets: 3, repsHyp: "20-40 sec", repsStr: "20-40 sec", repsEnd: "40-60 sec" },
  { name: "Handstand Push-up (wall)", style: ["calisthenics"], muscle: "shoulders", level: "advanced", equipment: ["none"], avoid: ["shoulder", "wrist"], sets: 4, repsHyp: "5-8", repsStr: "3-5", repsEnd: "8-10" },

  // ---------------- ARMS ----------------
  { name: "Barbell Bicep Curl", style: ["bodybuilding"], muscle: "arms", level: "beginner", equipment: ["barbell"], avoid: ["elbow", "wrist"], sets: 3, repsHyp: "10-12", repsStr: "6-8", repsEnd: "15-20" },
  { name: "Dumbbell Hammer Curl", style: ["bodybuilding"], muscle: "arms", level: "beginner", equipment: ["dumbbell"], avoid: ["elbow", "wrist"], sets: 3, repsHyp: "10-12", repsStr: "6-8", repsEnd: "15-20" },
  { name: "Tricep Rope Pushdown", style: ["bodybuilding"], muscle: "arms", level: "beginner", equipment: ["cable"], avoid: ["elbow"], sets: 3, repsHyp: "10-15", repsStr: "8-10", repsEnd: "15-20" },
  { name: "Skull Crushers", style: ["bodybuilding"], muscle: "arms", level: "intermediate", equipment: ["barbell", "bench"], avoid: ["elbow"], sets: 3, repsHyp: "10-12", repsStr: "8-10", repsEnd: "15-20" },
  { name: "Close-grip Bench Press", style: ["bodybuilding"], muscle: "arms", level: "intermediate", equipment: ["barbell", "bench"], avoid: ["wrist", "elbow", "shoulder"], sets: 3, repsHyp: "8-12", repsStr: "5-6", repsEnd: "15-20" },
  { name: "Diamond Push-ups", style: ["calisthenics"], muscle: "arms", level: "intermediate", equipment: ["none"], avoid: ["wrist", "elbow"], sets: 3, repsHyp: "10-15", repsStr: "6-10", repsEnd: "15-20" },
  { name: "Close-grip Chin-ups", style: ["calisthenics"], muscle: "arms", level: "intermediate", equipment: ["pull-up bar"], avoid: ["elbow", "shoulder"], sets: 3, repsHyp: "8-10", repsStr: "5-6", repsEnd: "10-12" },
  { name: "Bench / Chair Dips", style: ["calisthenics"], muscle: "arms", level: "beginner", equipment: ["bench"], avoid: ["shoulder", "wrist"], sets: 3, repsHyp: "10-15", repsStr: "8-10", repsEnd: "15-20" },

  // ---------------- CORE ----------------
  { name: "Plank", style: ["bodybuilding", "calisthenics"], muscle: "core", level: "beginner", equipment: ["none"], avoid: ["wrist", "lower_back"], sets: 3, repsHyp: "30-45 sec", repsStr: "30-45 sec", repsEnd: "45-60 sec" },
  { name: "Hanging Knee Raise", style: ["bodybuilding", "calisthenics"], muscle: "core", level: "intermediate", equipment: ["pull-up bar"], avoid: ["shoulder", "lower_back"], sets: 3, repsHyp: "12-15", repsStr: "10-12", repsEnd: "15-20" },
  { name: "Hanging Leg Raise", style: ["calisthenics"], muscle: "core", level: "advanced", equipment: ["pull-up bar"], avoid: ["shoulder", "lower_back"], sets: 3, repsHyp: "10-12", repsStr: "8-10", repsEnd: "12-15" },
  { name: "Russian Twist", style: ["bodybuilding", "calisthenics"], muscle: "core", level: "beginner", equipment: ["none", "dumbbell"], avoid: ["lower_back"], sets: 3, repsHyp: "15-20 per side", repsStr: "12-15 per side", repsEnd: "20-25 per side" },
  { name: "Cable Woodchopper", style: ["bodybuilding"], muscle: "core", level: "intermediate", equipment: ["cable"], avoid: ["lower_back"], sets: 3, repsHyp: "12-15 per side", repsStr: "10-12 per side", repsEnd: "15-20 per side" },
  { name: "Hollow Body Hold", style: ["calisthenics"], muscle: "core", level: "intermediate", equipment: ["none"], avoid: ["lower_back"], sets: 3, repsHyp: "20-30 sec", repsStr: "20-30 sec", repsEnd: "30-45 sec" },
  { name: "Dead Bug", style: ["bodybuilding", "calisthenics"], muscle: "core", level: "beginner", equipment: ["none"], avoid: [], sets: 3, repsHyp: "10-12 per side", repsStr: "10-12 per side", repsEnd: "12-15 per side" },
  { name: "Dragon Flag Progression", style: ["calisthenics"], muscle: "core", level: "advanced", equipment: ["bench"], avoid: ["lower_back"], sets: 3, repsHyp: "5-8", repsStr: "4-6", repsEnd: "8-10" },
  { name: "Ab Wheel Rollout", style: ["bodybuilding", "calisthenics"], muscle: "core", level: "advanced", equipment: ["ab wheel"], avoid: ["lower_back", "shoulder"], sets: 3, repsHyp: "8-12", repsStr: "6-8", repsEnd: "10-15" }
];

/* ===========================================================
   WARM-UP POOL — dynamic movements, picked based on which
   muscle groups are trained that day.
   =========================================================== */
const WARMUPS = [
  { name: "Jumping Jacks", target: ["full"], avoid: [], duration: "60 sec" },
  { name: "Arm Circles (fwd + back)", target: ["chest", "shoulders", "back", "arms"], avoid: ["shoulder"], duration: "30 sec each direction" },
  { name: "Bodyweight Squats", target: ["legs"], avoid: ["knee"], duration: "15 reps" },
  { name: "Leg Swings (front-back & side)", target: ["legs"], avoid: ["knee"], duration: "10 per leg" },
  { name: "Cat-Cow Stretch", target: ["back", "core"], avoid: ["lower_back"], duration: "10 reps" },
  { name: "Band Pull-aparts", target: ["back", "shoulders"], avoid: ["shoulder"], duration: "15 reps" },
  { name: "World's Greatest Stretch", target: ["full"], avoid: ["knee", "lower_back"], duration: "5 per side" },
  { name: "Wrist Circles & Flexor Stretch", target: ["chest", "arms", "back"], avoid: ["wrist"], duration: "30 sec" },
  { name: "High Knees", target: ["legs", "full"], avoid: ["knee"], duration: "30 sec" },
  { name: "Scapular Pull-ups / Shrugs", target: ["back", "shoulders"], avoid: ["shoulder"], duration: "10 reps" }
];

/* ===========================================================
   STRETCH POOL — static stretches for cool-down, filtered
   by trained muscles and injuries.
   =========================================================== */
const STRETCHES = [
  { name: "Doorway Chest Stretch", target: ["chest"], avoid: ["shoulder"], duration: "30 sec per side" },
  { name: "Cross-body Shoulder Stretch", target: ["shoulders", "back"], avoid: ["shoulder"], duration: "30 sec per side" },
  { name: "Child's Pose", target: ["back", "core"], avoid: ["knee"], duration: "45 sec" },
  { name: "Standing Quad Stretch", target: ["legs"], avoid: ["knee"], duration: "30 sec per side" },
  { name: "Standing Hamstring Stretch", target: ["legs"], avoid: ["lower_back"], duration: "30 sec per side" },
  { name: "Hip Flexor Lunge Stretch", target: ["legs", "core"], avoid: ["knee"], duration: "30 sec per side" },
  { name: "Overhead Tricep Stretch", target: ["arms"], avoid: ["shoulder", "elbow"], duration: "30 sec per side" },
  { name: "Wrist Flexor/Extensor Stretch", target: ["arms", "chest"], avoid: ["wrist"], duration: "20 sec each" },
  { name: "Seated Spinal Twist", target: ["back", "core"], avoid: ["lower_back"], duration: "30 sec per side" },
  { name: "Calf Wall Stretch", target: ["legs"], avoid: [], duration: "30 sec per side" }
];

/* ===========================================================
   SPLIT TEMPLATES — which muscle groups get trained on which
   day, based on how many days per week the user picks.
   =========================================================== */
const SPLITS = {
  3: [
    { day: "Day 1 — Full Body A", muscles: ["chest", "back", "legs", "core"] },
    { day: "Day 2 — Full Body B", muscles: ["shoulders", "arms", "legs", "core"] },
    { day: "Day 3 — Full Body C", muscles: ["chest", "back", "legs", "core"] }
  ],
  4: [
    { day: "Day 1 — Upper", muscles: ["chest", "back", "shoulders", "arms"] },
    { day: "Day 2 — Lower", muscles: ["legs", "core"] },
    { day: "Day 3 — Upper", muscles: ["chest", "back", "shoulders", "arms"] },
    { day: "Day 4 — Lower", muscles: ["legs", "core"] }
  ],
  5: [
    { day: "Day 1 — Push (Chest/Shoulders)", muscles: ["chest", "shoulders"] },
    { day: "Day 2 — Pull (Back)", muscles: ["back"] },
    { day: "Day 3 — Legs", muscles: ["legs"] },
    { day: "Day 4 — Arms & Core", muscles: ["arms", "core"] },
    { day: "Day 5 — Full Body", muscles: ["chest", "back", "legs"] }
  ],
  6: [
    { day: "Day 1 — Push", muscles: ["chest", "shoulders", "arms"] },
    { day: "Day 2 — Pull", muscles: ["back", "arms"] },
    { day: "Day 3 — Legs", muscles: ["legs", "core"] },
    { day: "Day 4 — Push", muscles: ["chest", "shoulders", "arms"] },
    { day: "Day 5 — Pull", muscles: ["back", "arms"] },
    { day: "Day 6 — Legs", muscles: ["legs", "core"] }
  ]
};
