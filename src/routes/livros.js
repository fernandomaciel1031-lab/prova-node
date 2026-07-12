const express = require("express");
const { LivrosController } = require("../controllers/LivrosController");

const livrosRouter = express.Router();

livrosRouter.get("/:id", new LivrosController().buscarLivroPeloId);

module.exports = {
  livrosRouter,
};
