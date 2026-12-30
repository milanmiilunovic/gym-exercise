const test = require("node:test");
const assert = require("node:assert");
const app = require("../src/app");

// Starts the app on a free port, calls the endpoint and checks the JSON.
test("GET /api/exercises?muscle=back returns JSON with total_reps", async () => {
  const server = app.listen(0);
  try {
    const port = server.address().port;
    const response = await fetch(`http://127.0.0.1:${port}/api/exercises?muscle=back`);
    assert.strictEqual(response.status, 200);
    const data = await response.json();
    assert.strictEqual(data.length, 2);
    assert.strictEqual(data[0].total_reps, data[0].sets * data[0].reps);
  } finally {
    server.close();
  }
});
