const { conectarDb } = require("../db/conexao");

class LivrosModel {
    async buscarTodos() {
        const db = await conectarDb();
      return await db.all("SELECT * FROM livros");
    }

    async buscarLivroPeloId(id) {
        const db = await conectarDb();
        return await db.get(
            "SELECT * FROM livros WHERE id=?",
            [id]
        );
    }

    async criarLivro(titulo, autor, estoque) {
        const db = await conectarDb();
        const result = await db.run(
            "INSERT INTO livros (titulo, autor, estoque) VALUES (?,?,?)",
            [titulo, autor, estoque]
        );

        return {
            id: result.lastID,
            titulo,
            autor,
            estoque
        };
    }

    async atualizarLivro(id, titulo, autor, estoque) {
        const db = await conectarDb();

        await db.run(
            "UPDATE livros SET titulo=?, autor=?, estoque=? WHERE id=?",
            [titulo, autor, estoque, id]
        );
    }

    async deletarLivro(id) {
        const db = await conectarDb();

        await db.run(
            "DELETE FROM livros WHERE id=?",
            [id]
        );
    }

}

module.exports = {
    LivrosModel
};