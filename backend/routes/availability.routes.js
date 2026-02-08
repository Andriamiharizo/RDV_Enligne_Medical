const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.middleware");
const {
  createAvailability,
  getDoctorAvailability,
} = require("../controllers/availability.controller");

router.post("/", auth, createAvailability);
router.get("/:doctorId", getDoctorAvailability);

module.exports = router;
