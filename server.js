import express from "express";
import userRoutes from "./src/routes/user.routes.js";

const app = express();
const PORT = 3000;

// Middlewares
app.use(express.json());

// Rotas
app.use("/users", userRoutes);

// Rota base
app.get("/", (req, res) => {
  res.status(200).json({ message: "API de CRUD de Usuários está funcionando!" });
});

// Rota não encontrada
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Rota não encontrada." });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
