const pool = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

/* =========================
   REGISTER
   ========================= */
const register = async (req, res) => {
  try {
    const { fullname, email, password, role, specialty } = req.body;

    // Vérifier si l'utilisateur existe déjà
    const userExist = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (userExist.rows.length > 0) {
      return res.status(400).json({ message: "Email déjà utilisé" });
    }

    // Chiffrement du mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insertion utilisateur
    const newUser = await pool.query(
      `INSERT INTO users (fullname, email, password, role, specialty)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, fullname, email, role, specialty`,
      [
        fullname,
        email,
        hashedPassword,
        role,
        role === "doctor" ? specialty : null,
      ]
    );

    res.status(201).json({
      message: "Compte créé avec succès",
      user: newUser.rows[0],
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/* =========================
   LOGIN
   ========================= */
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (user.rows.length === 0) {
      return res.status(401).json({ message: "Email incorrect" });
    }

    const validPassword = await bcrypt.compare(
      password,
      user.rows[0].password
    );

    if (!validPassword) {
      return res.status(401).json({ message: "Mot de passe incorrect" });
    }

    const token = jwt.sign(
      {
        id: user.rows[0].id,
        role: user.rows[0].role,
      },
      "SECRET_KEY",
      { expiresIn: "1d" }
    );

    res.json({
      message: "Connexion réussie",
      token,
      user: {
        id: user.rows[0].id,
        fullname: user.rows[0].fullname,
        role: user.rows[0].role,
        specialty: user.rows[0].specialty,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { register, login };
