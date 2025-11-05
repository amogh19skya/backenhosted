const express = require("express");
const app = express();
const db = require("./src/configs/db");
const config = require("./src/configs/config");

app.use(express.json());

db.connect();

// routes
const authRoute = require("./src/routes/authRoutes");

app.use("/api/auth/v1", authRoute);

const port = config.PORT;

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
