const pool = require("../config/db");
const { isValidDate, isValidMonth, isValidId } = require("../utils/validation");

const validSlots = [
  "Morning (fasting)",
  "After breakfast",
  "After lunch",
  "After dinner"
];

const validateReading = (readingDate, timeSlot, value) => {
  if (!readingDate || !timeSlot || value === undefined) {
    return "Reading date, time slot and value are required.";
  }
  if (!isValidDate(readingDate)) {
    return "Invalid date. Use a real date in YYYY-MM-DD format.";
  }
  if (!validSlots.includes(timeSlot)) {
    return "Invalid time slot.";
  }
  if (!Number.isInteger(value) || value < 40 || value > 600) {
    return "Glucose value must be an integer between 40 and 600.";
  }
  return null;
};

const addReading = async (req, res) => {
  try {
    const { reading_date, time_slot, value } = req.body || {};
    const validationError = validateReading(reading_date, time_slot, value);
    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const result = await pool.query(
      `INSERT INTO readings (user_id, reading_date, time_slot, value)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [req.user.id, reading_date, time_slot, value]
    );

    return res.status(201).json({
      success: true,
      message: "Glucose reading added successfully!",
      reading: result.rows[0]
    });
  } catch (error) {
    console.error("Add reading error:", error.message);
    if (error.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "A reading already exists for this date and time slot."
      });
    }
    return res.status(500).json({
      success: false,
      message: "Server error while adding reading."
    });
  }
};

const getReadings = async (req, res) => {
  try {
    const { date, month } = req.query;
    if (date !== undefined && month !== undefined) {
      return res.status(400).json({
        success: false,
        message: "Use either a date or a month filter, not both."
      });
    }

    let query = "SELECT * FROM readings WHERE user_id = $1";
    const values = [req.user.id];

    if (date !== undefined) {
      if (!isValidDate(date)) {
        return res.status(400).json({
          success: false,
          message: "Invalid date. Use a real date in YYYY-MM-DD format."
        });
      }
      values.push(date);
      query += ` AND reading_date = $${values.length}`;
    } else if (month !== undefined) {
      if (!isValidMonth(month)) {
        return res.status(400).json({
          success: false,
          message: "Month must be in YYYY-MM format."
        });
      }
      values.push(`${month}-01`);
      query += ` AND reading_date >= $${values.length}::date
                 AND reading_date < ($${values.length}::date + INTERVAL '1 month')`;
    }

    query += " ORDER BY reading_date DESC, created_at DESC";
    const result = await pool.query(query, values);
    return res.status(200).json({
      success: true,
      message: "Glucose readings fetched successfully!",
      count: result.rows.length,
      readings: result.rows
    });
  } catch (error) {
    console.error("Get readings error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching readings."
    });
  }
};

const getReadingById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ success: false, message: "Invalid reading ID." });
    }

    const result = await pool.query(
      `SELECT * FROM readings WHERE id = $1 AND user_id = $2`,
      [id, req.user.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Glucose reading not found."
      });
    }
    return res.status(200).json({
      success: true,
      message: "Glucose reading fetched successfully!",
      reading: result.rows[0]
    });
  } catch (error) {
    console.error("Get reading error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching reading."
    });
  }
};

const updateReading = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ success: false, message: "Invalid reading ID." });
    }

    const { reading_date, time_slot, value } = req.body || {};
    const validationError = validateReading(reading_date, time_slot, value);
    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const result = await pool.query(
      `UPDATE readings
       SET reading_date = $1,
           time_slot = $2,
           value = $3,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $4 AND user_id = $5
       RETURNING *`,
      [reading_date, time_slot, value, id, req.user.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Glucose reading not found."
      });
    }
    return res.status(200).json({
      success: true,
      message: "Glucose reading updated successfully!",
      reading: result.rows[0]
    });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "A reading already exists for this date and time slot."
      });
    }
    console.error("Update reading error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while updating reading."
    });
  }
};

const deleteReading = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ success: false, message: "Invalid reading ID." });
    }

    const result = await pool.query(
      `DELETE FROM readings
       WHERE id = $1 AND user_id = $2
       RETURNING id`,
      [id, req.user.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Glucose reading not found."
      });
    }
    return res.status(200).json({
      success: true,
      message: "Glucose reading deleted successfully!"
    });
  } catch (error) {
    console.error("Delete reading error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while deleting reading."
    });
  }
};

module.exports = {
  addReading,
  getReadings,
  getReadingById,
  updateReading,
  deleteReading
};
