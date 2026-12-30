const app = require("./src/app");

// Render gives the port in the PORT variable; locally it is 3000.
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Gym Exercises running on http://localhost:${port}`);
});
