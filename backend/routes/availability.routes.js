const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.middleware");
const {
  createAvailability,
  getDoctorAvailability,
  updateAvailability,
  deleteAvailability,
  getMyAvailability
} = require("../controllers/availability.controller");

// Routes protégées par authentification
router.post("/", auth, createAvailability);
router.get("/doctor/:doctorId", getDoctorAvailability); // Route utilisée par le frontend
router.get("/my-availability", auth, getMyAvailability); // Pour le dashboard docteur
router.put("/:id", auth, updateAvailability);           // Modification
router.delete("/:id", auth, deleteAvailability);        // Suppression

module.exports = router;