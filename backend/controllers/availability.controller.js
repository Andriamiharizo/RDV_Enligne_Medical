const pool = require("../config/db");

const createAvailability = async (req, res) => {
  const { available_date, start_time, end_time } = req.body;

  const result = await pool.query(
    "INSERT INTO availability (doctor_id, available_date, start_time, end_time) VALUES ($1,$2,$3,$4) RETURNING *",
    [req.user.id, available_date, start_time, end_time]
  );

  res.status(201).json(result.rows[0]);
};

const getDoctorAvailability = async (req, res) => {
  const result = await pool.query(
    "SELECT * FROM availability WHERE doctor_id = $1 ORDER BY available_date",
    [req.params.doctorId]
  );

  res.json(result.rows);
};

module.exports = {
  createAvailability,
  getDoctorAvailability,
};
