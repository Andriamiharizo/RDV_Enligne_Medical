const express = require("express");
const router = express.Router();
const pool = require("../config/db");

/* 🔍 Liste des docteurs */
router.get("/doctors", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, fullname, specialty FROM users WHERE role = 'doctor'"
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* 🔍 Filtrer par spécialité */
router.get("/doctors/specialty/:specialty", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, fullname, specialty FROM users WHERE role='doctor' AND specialty=$1",
      [req.params.specialty]
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
