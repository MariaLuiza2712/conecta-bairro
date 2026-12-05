
function verificarLogin(req, res, next) {
    if (!req.session.usuario) {
        return res.redirect('/login');
    }

    return next();
}

function verificarEmpreendedor(req, res, next) {
    verificarLogin(req, res, () => {
        if (req.session.usuario.tipo !== 'empreendedor') {
            return res.status(403).send(
                'Acesso permitido somente para empreendedores!'
            );
        }

        return next();
    });
}

module.exports = {
    verificarLogin,
    verificarEmpreendedor
};
