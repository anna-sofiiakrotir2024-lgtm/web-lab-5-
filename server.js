// server.js
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5050;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cors());

// Простий тестовий маршрут
app.get("/", (req, res) => {
  res.json({ message: "Сервер працює! Вітаю, пані Софія ❤️" });
});

// Підключення маршрутів
const itemRoutes = require("./src/routes/item.routes");
app.use("/api/items", itemRoutes);

// // Запуск сервера
app.listen(PORT, () => {
  console.log(`Сервер запущено на порті ${PORT}`);
});
