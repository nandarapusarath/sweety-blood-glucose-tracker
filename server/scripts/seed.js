
const pool = require("../src/config/db");
const bcrypt = require("bcryptjs");

const seedDatabase = async () => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Create demo user with a hashed password
    const name = "Demo User";
    const email = "demo@sweety.com";
    const password = "SweetyDemo@123";

    const hashedPassword = await bcrypt.hash(password, 10);

    const userResult = await client.query(
      `INSERT INTO users (name, email, password_hash)
       VALUES ($1, $2, $3)
       ON CONFLICT (email)
       DO UPDATE SET
         name = EXCLUDED.name,
         password_hash = EXCLUDED.password_hash
       RETURNING id`,
      [name, email, hashedPassword]
    );

    const userId = userResult.rows[0].id;

    // Sample glucose readings
    const readings = [
      ["2026-12-12", "Morning (fasting)", 105],
      ["2026-12-12", "After breakfast", 145],
      ["2026-12-12", "After lunch", 132],
      ["2026-12-13", "Morning (fasting)", 98],
      ["2026-12-13", "After breakfast", 138],
      ["2026-12-13", "After dinner", 125],
      ["2026-12-14", "Morning (fasting)", 102],
      ["2026-12-14", "After breakfast", 142],
      ["2026-12-14", "After lunch", 130],
      ["2026-12-14", "After dinner", 118]
    ];

    for (const [date, slot, value] of readings) {
      await client.query(
        `INSERT INTO readings (user_id, reading_date, time_slot, value)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (user_id, reading_date, time_slot)
         DO UPDATE SET value = EXCLUDED.value`,
        [userId, date, slot, value]
      );
    }

    await client.query("COMMIT");

    console.log("Database seeded successfully!");
    console.log("Demo email:", email);
    console.log("Demo password:", password);
    console.log("Sample readings:", readings.length);

  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;

  } finally {
    client.release();
    await pool.end();
  }
};

seedDatabase();

