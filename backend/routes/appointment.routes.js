const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.middleware");
const {
  createAppointment,
  getUserAppointments,
  getDoctorAppointments,
  updateStatus,
  getUserInfo,
} = require("../controllers/appointment.controller");

router.post("/", auth, createAppointment);
router.get("/user", auth, getUserAppointments);
router.get("/users", auth, getUserInfo);

// ✅ Accepter un RDV
router.put("/:id/accept", auth, (req, res) => {
  req.body.status = "accepted";
  updateAppointmentStatus(req, res);
});

// ✅ Refuser un RDV
router.put("/:id/refuse", auth, (req, res) => {
  req.body.status = "refused";
  updateAppointmentStatus(req, res);
});

router.get("/doctor", auth, getDoctorAppointments);
router.put("/:id", auth, updateStatus);

module.exports = router;
