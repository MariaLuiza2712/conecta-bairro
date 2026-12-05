
const Negocio = require('../models/negocio');
const ProdutoServico = require('../models/ProdutoServico');

// Exibir dashboard do empreendedor
async function exibirDashboard(req, res) {
    try {
        const negocio = await Negocio.buscarPorUsuarioId(req.session.usuario.id);

        if (!negocio) {
            return res.redirect('/teste');
        }

        const itens = await ProdutoServico.listarPorNegocio(negocio.id);

        return res.render('dashboard', {
            negocio,
            usuario: req.session.usuario,
            itens
        });

    } catch (erro) {
        console.error('Erro ao carregar dashboard:', erro);
        return res.status(500).send('Erro ao carregar a dashboard.');
    }
}

// Exibir formulário de edição do negócio


async function exibirEdicao(req, res) {
    console.log('ENTROU NA FUNÇÃO exibirEdicao');
    try {
        const negocio = await Negocio.buscarPorUsuarioId(req.session.usuario.id);

        if (!negocio) {
            return res.redirect('/teste');
        }

        const categorias = await Negocio.listarCategorias();

        if (!categorias || categorias.length === 0) {
            console.error('Nenhuma categoria foi encontrada no banco!');
            return res.status(500).send('Não foi possível carregar as categorias.');
        }

        console.log('Categorias carregadas:', categorias.length);

        return res.render('editar-negocio', {
            negocio,
            categorias
        });

    } catch (erro) {
        console.error('Erro ao carregar formulário de edição:', erro);
        return res.status(500).send('Erro ao carregar formulário de edição.');
    }
}

module.exports = {
    exibirDashboard,
    exibirEdicao
};
