const pool = require("../config/db");

const createAvailability = async (req, res) => {
  try {
    const { available_date, start_time, end_time } = req.body;

    const result = await pool.query(
      "INSERT INTO availability (doctor_id, available_date, start_time, end_time) VALUES ($1, $2, $3, $4) RETURNING *",
      [req.user.id, available_date, start_time, end_time]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Erreur création disponibilité:", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

const getDoctorAvailability = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM availability WHERE doctor_id = $1 ORDER BY available_date DESC",
      [req.params.doctorId]
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Erreur récupération disponibilités:", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// NOUVELLE FONCTION: Modifier une disponibilité
const updateAvailability = async (req, res) => {
  try {
    const { id } = req.params;
    const { available_date, start_time, end_time } = req.body;

    // Vérifier que la disponibilité appartient au docteur connecté
    const checkResult = await pool.query(
      "SELECT * FROM availability WHERE id = $1 AND doctor_id = $2",
      [id, req.user.id]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({ message: "Disponibilité non trouvée" });
    }

    const result = await pool.query(
      "UPDATE availability SET available_date = $1, start_time = $2, end_time = $3 WHERE id = $4 RETURNING *",
      [available_date, start_time, end_time, id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Erreur modification disponibilité:", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// NOUVELLE FONCTION: Supprimer une disponibilité
const deleteAvailability = async (req, res) => {
  try {
    const { id } = req.params;

    // Vérifier que la disponibilité appartient au docteur connecté
    const checkResult = await pool.query(
      "SELECT * FROM availability WHERE id = $1 AND doctor_id = $2",
      [id, req.user.id]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({ message: "Disponibilité non trouvée" });
    }

    await pool.query("DELETE FROM availability WHERE id = $1", [id]);

    res.json({ message: "Disponibilité supprimée avec succès" });
  } catch (error) {
    console.error("Erreur suppression disponibilité:", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// NOUVELLE FONCTION: Récupérer les disponibilités du médecin connecté
const getMyAvailability = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM availability WHERE doctor_id = $1 ORDER BY available_date DESC",
      [req.user.id]
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Erreur récupération mes disponibilités:", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

module.exports = {
  createAvailability,
  getDoctorAvailability,
  updateAvailability,    // Ajouté
  deleteAvailability,    // Ajouté
  getMyAvailability      // Ajouté (optionnel)
};