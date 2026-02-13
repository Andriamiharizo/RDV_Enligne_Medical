const pool = require("../config/db");

const createAppointment = async (req, res) => {
  const { doctor_id, appointment_date, note } = req.body;

  const result = await pool.query(
    "INSERT INTO appointments (user_id, doctor_id, appointment_date, note, status) VALUES ($1,$2,$3,$4,$5) RETURNING *",
    [req.user.id, doctor_id, appointment_date, note, "peding"]
  );

  res.status(201).json(result.rows[0]);
};

const getUserAppointments = async (req, res) => {
  const result = await pool.query(
    "SELECT * FROM appointments WHERE user_id = $1",
    [req.user.id]
  );
  res.json(result.rows);
};

const getUserInfo = async (req, res) => {
  const result = await pool.query(
    "SELECT * FROM users WHERE id = $1",
    [req.user.id]
  );

  res.json(result.rows);
};


const getDoctorAppointments = async (req, res) => {
  const result = await pool.query(
    "SELECT * FROM appointments WHERE doctor_id = $1",
    [req.user.id]
  );
  res.json(result.rows);
};



const updateStatus = async (req, res) => {
  const { status } = req.body;

  const result = await pool.query(
    "UPDATE appointments SET status=$1 WHERE id=$2 RETURNING *",
    [status, req.params.id]
  );

  res.json(result.rows[0]);
};

module.exports = {
  createAppointment,
  getUserAppointments,
  getDoctorAppointments,
  updateStatus,
  getUserInfo,
};
