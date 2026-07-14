const express = require("express");

const { LivrosController } = require("../controllers/LivrosController");

const { autenticar } = require("../middlewares/log");

const livrosRouter = express.Router();

const controller = new LivrosController();

livrosRouter.get( "/livros",autenticar,controller.listar);

livrosRouter.get("/livros/:id",autenticar,controller.buscarLivroPeloId);

livrosRouter.post("/livros",autenticar,controller.criarLivro);

livrosRouter.put("/livros/:id",autenticar,controller.atualizarLivro);

livrosRouter.delete("/livros/:id",autenticar,controller.deletarLivro);

module.exports = {
    livrosRouter
};