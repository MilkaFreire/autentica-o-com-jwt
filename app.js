const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const users = require("./data/users");

const app = express();

app.use(express.json());

// 🔐 LOGIN
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  console.log("BODY RECEBIDO:", req.body);

  const user = users.find(u => u.username === username);

  if (!user) {
    return res.status(401).json({ error: "Usuário não encontrado" });
  }

  const passwordMatch = bcrypt.compareSync(password, user.password);

  if (!passwordMatch) {
    return res.status(401).json({ error: "Senha inválida" });
  }

  const token = jwt.sign(
    {
      id: user.id,
      role: user.role
    },
    "segredo123",
    { expiresIn: "15m" }
  );

  return res.json({
    accessToken: token
  });
});

// 🌐 rota teste
app.get("/", (req, res) => {
  res.send("API rodando 🚀");
});

// 🚀 servidor
app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});