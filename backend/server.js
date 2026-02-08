require("dotenv").config();
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");

const app = express();

const appointmentRoutes = require("./routes/appointment.routes");

app.use("/api/appointments", appointmentRoutes);

const availabilityRoutes = require("./routes/availability.routes");

app.use("/api/availability", availabilityRoutes);

const userRoutes = require("./routes/user.routes");

app.use("/api/users", userRoutes);



app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

app.listen(5000, () => {
  console.log("Serveur backend lancé sur http://localhost:5000");
});
