const { conectarDb } = require("../db/conexao");

class LivrosModel {
  async buscarLivroPeloId(id) {
    const db = await conectarDb();

    const livro = await db.get("SELECT * FROM livros WHERE id = ?", [id]);

    return livro;
  }
}

module.exports = {
  LivrosModel,
};
