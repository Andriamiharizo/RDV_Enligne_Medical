require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

/* ================= CORS DOIT ÊTRE EN PREMIER ================= */
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

/* ================= MIDDLEWARE ================= */
app.use(express.json());

/* ================= ROUTES ================= */
const authRoutes = require("./routes/auth.routes");
const appointmentRoutes = require("./routes/appointment.routes");
const availabilityRoutes = require("./routes/availability.routes");
const userRoutes = require("./routes/user.routes");

app.use("/api/auth", authRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/availability", availabilityRoutes);
app.use("/api/users", userRoutes);

/* ================= SERVER ================= */
app.listen(5000, () => {
  console.log("Serveur backend lancé sur http://localhost:5000");
});
