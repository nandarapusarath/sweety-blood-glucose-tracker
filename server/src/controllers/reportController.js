
const pool = require("../config/db");
const { isValidDate, isValidMonth } = require("../utils/validation");

// DAILY GLUCOSE REPORT
const getDailyReport = async (req, res) => {
    try {
        const { date } = req.query;

        const reportDate = date || new Date().toISOString().slice(0, 10);

        if (!isValidDate(reportDate)) {
            return res.status(400).json({
                success: false,
                message: "Invalid date. Use a real date in YYYY-MM-DD format."
            });
        }

        const result = await pool.query(
            `SELECT
                COUNT(*) AS total_readings,
                AVG(value) AS average_value,
                MIN(value) AS minimum_value,
                MAX(value) AS maximum_value
             FROM readings
             WHERE user_id = $1
             AND reading_date = $2`,
            [req.user.id, reportDate]
        );

        return res.status(200).json({
            success: true,
            message: "Daily report fetched successfully!",
            date: reportDate,
            report: result.rows[0]
        });

    } catch (error) {
        console.error("Daily report error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Server error while fetching daily report."
        });
    }
};


// MONTHLY GLUCOSE REPORT
const getMonthlyReport = async (req, res) => {
    try {
        const { month } = req.query;

        const reportMonth = month || new Date().toISOString().slice(0, 7);

        if (!isValidMonth(reportMonth)) {
            return res.status(400).json({
                success: false,
                message: "Month must be in YYYY-MM format."
            });
        }

        const result = await pool.query(
            `SELECT
                COUNT(*) AS total_readings,
                AVG(value) AS average_value,
                MIN(value) AS minimum_value,
                MAX(value) AS maximum_value
             FROM readings
             WHERE user_id = $1
             AND reading_date >= $2::date
             AND reading_date < ($2::date + INTERVAL '1 month')`,
            [req.user.id, `${reportMonth}-01`]
        );

        return res.status(200).json({
            success: true,
            message: "Monthly report fetched successfully!",
            month: reportMonth,
            report: result.rows[0]
        });

    } catch (error) {
        console.error("Monthly report error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Server error while fetching monthly report."
        });
    }
};


module.exports = {
    getDailyReport,
    getMonthlyReport
};
