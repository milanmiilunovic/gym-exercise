// Our own data: the backend serves it, no external API and no secrets needed.
const exercises = [
  { id: 1, name: "Bench Press", muscle: "chest", level: "intermediate", sets: 4, reps: 8 },
  { id: 2, name: "Push-up", muscle: "chest", level: "beginner", sets: 3, reps: 15 },
  { id: 3, name: "Squat", muscle: "legs", level: "intermediate", sets: 4, reps: 10 },
  { id: 4, name: "Lunge", muscle: "legs", level: "beginner", sets: 3, reps: 12 },
  { id: 5, name: "Deadlift", muscle: "back", level: "advanced", sets: 3, reps: 5 },
  { id: 6, name: "Pull-up", muscle: "back", level: "intermediate", sets: 3, reps: 8 },
  { id: 7, name: "Plank", muscle: "core", level: "beginner", sets: 3, reps: 1 },
  { id: 8, name: "Shoulder Press", muscle: "shoulders", level: "intermediate", sets: 3, reps: 10 }
];

// Returns all exercises, or only those for one muscle group (case does not matter).
function filterByMuscle(list, muscle) {
  if (!muscle) return list;
  const wanted = String(muscle).trim().toLowerCase();
  return list.filter((exercise) => exercise.muscle === wanted);
}

// Returns one exercise by id, or null if the id is not a positive whole number or does not exist.
function findById(list, id) {
  const number = Number(id);
  if (!Number.isInteger(number) || number < 1) return null;
  return list.find((exercise) => exercise.id === number) || null;
}

// Total repetitions of one exercise: sets x reps.
function totalReps(exercise) {
  return exercise.sets * exercise.reps;
}

module.exports = { exercises, filterByMuscle, findById, totalReps };
