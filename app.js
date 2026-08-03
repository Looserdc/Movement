/* ===========================================================
   FITFORGE — GENERATION ENGINE
   Rule-based personalization: takes the user's profile and
   filters/scores the exercise database to build a real plan.
   This is intentionally readable — swap generatePlan() for a
   real LLM call later without touching the UI code.
   =========================================================== */

const LEVEL_RANK = { beginner: 0, intermediate: 1, advanced: 2 };

const state = {
  step: 0,
  profile: {
    name: "",
    style: [],        // ['bodybuilding','calisthenics']
    level: "beginner",
    goal: "hypertrophy", // hypertrophy | strength | endurance
    days: 3,
    equipment: [],
    injuries: []
  }
};

function levelAllowed(userLevel, exLevel) {
  return LEVEL_RANK[exLevel] <= LEVEL_RANK[userLevel];
}

function equipmentOk(userEquip, exEquip) {
  if (exEquip.includes("none")) return true;
  return exEquip.some(e => userEquip.includes(e));
}

function injuryOk(userInjuries, exAvoid) {
  return !exAvoid.some(a => userInjuries.includes(a));
}

function styleOk(userStyles, exStyles) {
  return exStyles.some(s => userStyles.includes(s));
}

function pickExercisesForMuscle(muscle, profile, count, usedNames) {
  let pool = EXERCISES.filter(ex =>
    ex.muscle === muscle &&
    styleOk(profile.style, ex.style) &&
    levelAllowed(profile.level, ex.level) &&
    equipmentOk(profile.equipment, ex.equipment) &&
    injuryOk(profile.injuries, ex.avoid) &&
    !usedNames.has(ex.name)
  );
  // prefer exercises matching the user's exact level first, then easier ones
  pool.sort((a, b) => LEVEL_RANK[b.level] - LEVEL_RANK[a.level]);
  const picked = pool.slice(0, count);
  picked.forEach(p => usedNames.add(p.name));
  return picked;
}

function repsFor(ex, goal) {
  if (goal === "strength") return ex.repsStr;
  if (goal === "endurance") return ex.repsEnd;
  return ex.repsHyp;
}

function buildWarmup(muscles, injuries) {
  const targets = new Set([...muscles, "full"]);
  return WARMUPS
    .filter(w => w.target.some(t => targets.has(t)) && injuryOk(injuries, w.avoid))
    .slice(0, 5);
}

function buildStretch(muscles, injuries) {
  const targets = new Set(muscles);
  return STRETCHES
    .filter(s => s.target.some(t => targets.has(t)) && injuryOk(injuries, s.avoid))
    .slice(0, 5);
}

function generatePlan(profile) {
  const split = SPLITS[profile.days];

  const days = split.map(dayTemplate => {
    // usedNames resets every day on purpose: real training programs repeat
    // core lifts across sessions (that's how progressive overload works) —
    // only avoid repeating the SAME exercise twice within one day.
    const usedNames = new Set();
    const exercisesPerMuscle = dayTemplate.muscles.length <= 2 ? 3 : 2;
    let dayExercises = [];

    dayTemplate.muscles.forEach(muscle => {
      const picked = pickExercisesForMuscle(muscle, profile, exercisesPerMuscle, usedNames);
      dayExercises = dayExercises.concat(
        picked.map(ex => ({
          ...ex,
          reps: repsFor(ex, profile.goal)
        }))
      );
    });

    // if injuries wiped out too many options, top up from any allowed muscle in the day
    if (dayExercises.length < 3) {
      dayTemplate.muscles.forEach(muscle => {
        if (dayExercises.length >= 3) return;
        const more = pickExercisesForMuscle(muscle, profile, 2, usedNames);
        dayExercises = dayExercises.concat(more.map(ex => ({ ...ex, reps: repsFor(ex, profile.goal) })));
      });
    }

    return {
      title: dayTemplate.day,
      warmup: buildWarmup(dayTemplate.muscles, profile.injuries),
      exercises: dayExercises,
      stretch: buildStretch(dayTemplate.muscles, profile.injuries)
    };
  });

  return { profile, days };
}
