const SENHA = "2911";

function autenticar(req, res, next) {

    const token = req.headers.authorization;

    if (!token || token !== SENHA) {
        return res.status(401).json({
            mensagem: "Não autorizado."
        });
    }

    next();
}

module.exports = {
    autenticar
};