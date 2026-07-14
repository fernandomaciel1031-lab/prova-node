const { LivrosModel } = require("../models/LivrosModel");

class LivrosController {

    async listar(req, res) {

        const livros = await new LivrosModel().buscarTodos();

        return res.json(livros);
    }

    async buscarLivroPeloId(req, res) {
        const id = req.params.id;
        const livro = await new LivrosModel().buscarLivroPeloId(id);
        return res.json(livro);
    }

    async criarLivro(req, res) {
        const { titulo, autor, estoque } = req.body;
        const livro = await new LivrosModel().criarLivro(titulo,autor,estoque);
        return res.status(201).json(livro);
    }

    async atualizarLivro(req, res) {
        const id = req.params.id;
        const { titulo, autor, estoque } = req.body;
        await new LivrosModel().atualizarLivro(id,titulo,autor,estoque);

        return res.json({
            mensagem: "Livro atualizado"
        });
    }

    async deletarLivro(req, res) {

        const id = req.params.id;

        await new LivrosModel().deletarLivro(id);

        return res.json({
            mensagem: "Livro removido"
        });
    }

}

module.exports = {
    LivrosController
};