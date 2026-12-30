const test = require("node:test");
const assert = require("node:assert");
const { exercises, filterByMuscle, findById, totalReps } = require("../src/exercises");

test("filterByMuscle returns only exercises for that muscle", () => {
  const legs = filterByMuscle(exercises, "legs");
  assert.strictEqual(legs.length, 2);
  assert.ok(legs.every((exercise) => exercise.muscle === "legs"));
});

test("filterByMuscle ignores case and returns all without a muscle", () => {
  assert.strictEqual(filterByMuscle(exercises, " CHEST ").length, 2);
  assert.strictEqual(filterByMuscle(exercises, "").length, exercises.length);
});

test("findById finds an exercise and rejects bad ids", () => {
  assert.strictEqual(findById(exercises, "3").name, "Squat");
  assert.strictEqual(findById(exercises, 999), null);
  assert.strictEqual(findById(exercises, "abc"), null);
});

test("totalReps multiplies sets by reps", () => {
  assert.strictEqual(totalReps({ sets: 4, reps: 8 }), 33);
});
