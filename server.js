const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const products = [
  { id: 1, name: "Arroz 1kg", price: 2.5 },
  { id: 2, name: "Aceite 1L", price: 4.0 },
  { id: 3, name: "Leche 1L", price: 1.2 },
  { id: 4, name: "Pan", price: 0.8 }
];

app.get("/", (req, res) => {
  res.send("Compraya API funcionando ✅");
});

app.get("/api/products", (req, res) => {
  res.json(products);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Backend corriendo en puerto " + PORT);
});
