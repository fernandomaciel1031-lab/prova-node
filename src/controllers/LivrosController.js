const { LivrosModel } = require("../models/LivrosModel");

class LivrosController {
  async buscarLivroPeloId(req, res) {
    const id = req.params.id;

    const livro = await new LivrosModel().buscarLivroPeloId(id);

    return res.status(200).json({
      livro: livro,
    });
  }
}

module.exports = {
  LivrosController,
};
