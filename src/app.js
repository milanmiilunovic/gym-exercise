const express = require("express");
const path = require("path");
const { exercises, filterByMuscle, findById, totalReps } = require("./exercises");

const app = express();

// The page (public/index.html) is served from the same server.
app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// GET /api/exercises            -> all exercises
// GET /api/exercises?muscle=legs -> only legs
app.get("/api/exercises", (req, res) => {
  const list = filterByMuscle(exercises, req.query.muscle);
  res.json(list.map((exercise) => ({ ...exercise, total_reps: totalReps(exercise) })));
});

// GET /api/exercises/3 -> one exercise, 404 if it does not exist
app.get("/api/exercises/:id", (req, res) => {
  const exercise = findById(exercises, req.params.id);
  if (!exercise) return res.status(404).json({ error: "Exercise not found." });
  res.json({ ...exercise, total_reps: totalReps(exercise) });
});

module.exports = app;
