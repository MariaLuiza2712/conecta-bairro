
const ProdutoServico = require('../models/ProdutoServico');
const Negocio = require('../models/negocio');

// Organizar e validar os dados do formulário
function obterDadosProdutoServico(body) {
    const nome = (body.nome || '').trim();
    const descricao = (body.descricao || '').trim();
    const precoInformado = (body.preco || '').trim().replace(',', '.');
    const preco = precoInformado === '' ? null : Number(precoInformado);
    const tipo = (body.tipo || '').trim();

    if (!nome || !descricao || !['produto', 'servico'].includes(tipo)) {
        return {
            erro: 'Preencha os campos obrigatórios corretamente.'
        };
    }

    if (preco !== null && (!Number.isFinite(preco) || preco < 0)) {
        return {
            erro: 'Informe um preço válido.'
        };
    }

    return {
        dados: {
            nome,
            descricao,
            preco,
            tipo
        },
        erro: null
    };
}

// Cadastrar produto ou serviço
async function cadastrar(req, res) {
    try {
        const resultado = obterDadosProdutoServico(req.body);

        if (resultado.erro) {
            return res.status(400).send(resultado.erro);
        }

        const negocio = await Negocio.buscarPorUsuarioId(req.session.usuario.id);

        if (!negocio) {
            return res.status(404).send('Negócio não encontrado.');
        }

        await ProdutoServico.criar({
            ...resultado.dados,
            negocioId: negocio.id
        });

        return res.redirect('/dashboard');

    } catch (erro) {
        console.error('Erro ao cadastrar produto ou serviço:', erro);
        return res.status(500).send('Erro ao cadastrar produto ou serviço.');
    }
}

// Excluir produto ou serviço
async function excluir(req, res) {
    try {
        const negocio = await Negocio.buscarPorUsuarioId(req.session.usuario.id);

        if (!negocio) {
            return res.status(404).send('Negócio não encontrado.');
        }

        await ProdutoServico.excluir(req.params.id, negocio.id);

        return res.redirect('/dashboard');

    } catch (erro) {
        console.error('Erro ao excluir produto ou serviço:', erro);
        return res.status(500).send('Erro ao excluir produto ou serviço.');
    }
}

// Exibir formulário de edição
async function exibirEdicao(req, res) {
    try {
        const negocio = await Negocio.buscarPorUsuarioId(req.session.usuario.id);

        if (!negocio) {
            return res.status(404).send('Negócio não encontrado.');
        }

        const item = await ProdutoServico.buscarPorId(
            req.params.id,
            negocio.id
        );

        if (!item) {
            return res.status(404).send('Produto ou serviço não encontrado.');
        }

        return res.render('editar-produto', { item });

    } catch (erro) {
        console.error('Erro ao carregar edição:', erro);
        return res.status(500).send('Erro ao carregar formulário de edição.');
    }
}

// Atualizar produto ou serviço
async function atualizar(req, res) {
    try {
        const resultado = obterDadosProdutoServico(req.body);

        if (resultado.erro) {
            return res.status(400).send(resultado.erro);
        }

        const negocio = await Negocio.buscarPorUsuarioId(req.session.usuario.id);

        if (!negocio) {
            return res.status(404).send('Negócio não encontrado.');
        }

        await ProdutoServico.atualizar(
            req.params.id,
            negocio.id,
            resultado.dados
        );

        return res.redirect('/dashboard');

    } catch (erro) {
        console.error('Erro ao atualizar produto ou serviço:', erro);
        return res.status(500).send('Erro ao atualizar produto ou serviço.');
    }
}

module.exports = {
    cadastrar,
    excluir,
    exibirEdicao,
    atualizar
};
