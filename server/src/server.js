const app = require("./app");
const pool = require("./config/db");

if (!process.env.JWT_SECRET || !process.env.DATABASE_URL) {
  console.error("JWT_SECRET and DATABASE_URL must be set before the server can start.");
  process.exit(1);
}

const PORT = process.env.PORT || 5000;

pool.query("SELECT NOW()")
  .then(() => {
    console.log("PostgreSQL connected successfully!");

    app.listen(PORT, () => {
      console.log(`Sweety server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  });
