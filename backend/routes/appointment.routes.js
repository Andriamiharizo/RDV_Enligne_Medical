const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.middleware");
const {
  createAppointment,
  getUserAppointments,
  getDoctorAppointments,
  updateStatus,
} = require("../controllers/appointment.controller");

router.post("/", auth, createAppointment);
router.get("/user", auth, getUserAppointments);
router.get("/doctor", auth, getDoctorAppointments);
router.put("/:id", auth, updateStatus);

module.exports = router;
