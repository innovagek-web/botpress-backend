import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Ruta para recibir pedidos desde el Botpress
app.post("/order", (req, res) => {
  const order = req.body;
  console.log("Nuevo pedido recibido:", order);

  // Aquí podrías conectar con el sistema de pedidos del restaurante
  res.json({ success: true, message: "Pedido recibido correctamente" });
});

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("Backend conectado con Botpress 🚀");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor activo en puerto ${PORT}`));
