// Calls our backend and draws one card per exercise.
function loadExercises(muscle) {
  const status = document.getElementById("status");
  const list = document.getElementById("list");
  status.textContent = "Loading...";
  list.innerHTML = "";

  const url = muscle ? "/api/exercises?muscle=" + encodeURIComponent(muscle) : "/api/exercises";
  fetch(url)
    .then((response) => {
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.json();
    })
    .then((exercises) => {
      status.textContent = exercises.length + " exercises";
      exercises.forEach((exercise) => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML =
          "<h2></h2>" +
          '<span class="tag"></span>' +
          "<p class='level'></p>" +
          "<p class='reps'></p>";
        card.querySelector("h2").textContent = exercise.name;
        card.querySelector(".tag").textContent = exercise.muscle;
        card.querySelector(".level").textContent = "Level: " + exercise.level;
        card.querySelector(".reps").textContent =
          exercise.sets + " x " + exercise.reps + " = " + exercise.total_reps + " reps";
        list.appendChild(card);
      });
    })
    .catch(() => {
      status.textContent = "Could not load the exercises.";
    });
}

document.querySelectorAll(".filters button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    loadExercises(button.dataset.muscle);
  });
});

loadExercises("");
