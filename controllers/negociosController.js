const Negocio = require('../models/negocio');
const ProdutoServico = require('../models/ProdutoServico');

// Exibir mensagens padronizadas
function exibirMensagem(res, dados) {
    return res.status(dados.status || 200).render('mensagem', {
        titulo: dados.titulo,
        mensagem: dados.mensagem,
        tipo: dados.tipo || 'erro',
        link: dados.link || '/',
        textoLink: dados.textoLink || 'Voltar ao início',
        linkSecundario: dados.linkSecundario || null,
        textoLinkSecundario: dados.textoLinkSecundario || null
    });
}

// Organizar os dados recebidos do formulário
function obterDadosDoFormulario(body) {
    return {
        nome: (body.nome || '').trim(),
        descricao: (body.descricao || '').trim(),
        categoria: (body.categoria || '').trim(),
        categoriaOutros: (body.categoria_outros || '').trim(),
        whatsapp: (body.whatsapp || '').trim(),
        telefone: (body.telefone || '').trim(),
        emailPublico: (body.email_publico || '').trim(),
        cep: (body.cep || '').replace(/\D/g, ''),
        rua: (body.rua || '').trim(),
        numero: (body.numero || '').trim(),
        complemento: (body.complemento || '').trim(),
        bairro: (body.bairro || '').trim()
    };
}

// Validar os dados do negócio
function validarDadosNegocio(dados) {
    if (!dados.nome || !dados.descricao || !dados.categoria ||
        !dados.whatsapp || !dados.cep || !dados.rua ||
        !dados.numero || !dados.bairro) {
        return 'Preencha todos os campos obrigatórios!';
    }

    if (dados.categoria === 'Outros' && !dados.categoriaOutros) {
        return 'Informe o tipo do seu negócio!';
    }

    if (!/^\d{8}$/.test(dados.cep)) {
        return 'O CEP deve conter 8 números!';
    }

    const whatsappNumeros = dados.whatsapp.replace(/\D/g, '');

    if (whatsappNumeros.length < 10 || whatsappNumeros.length > 11) {
        return 'Informe um WhatsApp válido!';
    }

    if (dados.emailPublico &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.emailPublico)) {
        return 'Informe um e-mail válido!';
    }

    return null;
}

// Cadastrar um negócio
async function cadastrar(req, res) {
    try {
        const dadosFormulario = obterDadosDoFormulario(req.body);

        const erroValidacao = validarDadosNegocio(dadosFormulario);

        if (erroValidacao) {
            return exibirMensagem(res, {
                status: 400,
                titulo: 'Dados inválidos',
                mensagem: erroValidacao,
                link: '/cadastro-negocio',
                textoLink: 'Voltar ao cadastro'
            });
        }

        const categorias = await Negocio.buscarCategoriaPorNome(
            dadosFormulario.categoria
        );

        if (categorias.length === 0) {
            return exibirMensagem(res, {
                status: 400,
                titulo: 'Categoria não encontrada',
                mensagem: 'A categoria selecionada não está disponível. Verifique o formulário e tente novamente.',
                link: '/cadastro-negocio',
                textoLink: 'Voltar ao cadastro'
            });
        }

        const dados = {
            nome: dadosFormulario.nome,
            descricao: dadosFormulario.descricao,
            categoriaId: categorias[0].id,
            categoriaOutros: dadosFormulario.categoria === 'Outros'
                ? dadosFormulario.categoriaOutros
                : null,
            whatsapp: dadosFormulario.whatsapp,
            telefone: dadosFormulario.telefone || null,
            emailPublico: dadosFormulario.emailPublico || null,
            cep: dadosFormulario.cep,
            rua: dadosFormulario.rua,
            numero: dadosFormulario.numero,
            complemento: dadosFormulario.complemento || null,
            bairro: dadosFormulario.bairro,
            usuarioId: req.session.usuario.id
        };

        await Negocio.criar(dados);

        return exibirMensagem(res, {
            titulo: 'Cadastro realizado!',
            mensagem: 'Seu negócio foi cadastrado com sucesso no Conecta Bairro.',
            tipo: 'sucesso',
            link: '/dashboard',
            textoLink: 'Acessar meu painel'
        });

    } catch (erro) {
        if (erro.code === 'ER_DUP_ENTRY') {
            return exibirMensagem(res, {
                status: 409,
                titulo: 'Negócio já cadastrado',
                mensagem: 'Você já possui um negócio cadastrado.',
                link: '/dashboard',
                textoLink: 'Acessar meu painel'
            });
        }

        console.error('Erro ao cadastrar negócio:', erro);

        return exibirMensagem(res, {
            status: 500,
            titulo: 'Erro no cadastro',
            mensagem: 'Não foi possível cadastrar seu negócio. Tente novamente mais tarde.',
            link: '/cadastro-negocio',
            textoLink: 'Voltar ao cadastro'
        });
    }
}

// Listar negócios cadastrados
async function listar(req, res) {
    try {
        const termo = (req.query.busca || '').trim();
        const categoriaId = req.query.categoria || '';
        const bairroSelecionado = (req.query.bairro || '').trim();

        const negocios = await Negocio.listarTodos(
            termo,
            categoriaId,
            bairroSelecionado
        );

        const categorias = await Negocio.listarCategorias();
        const bairros = await Negocio.listarBairros();

        return res.render('negocios', {
            negocios,
            busca: termo,
            categorias,
            categoriaSelecionada: categoriaId,
            bairros,
            bairroSelecionado
        });

    } catch (erro) {
        console.error('Erro ao buscar negócios:', erro);

        return exibirMensagem(res, {
            status: 500,
            titulo: 'Erro ao carregar negócios',
            mensagem: 'Não foi possível carregar a lista de negócios. Tente novamente mais tarde.',
            link: '/',
            textoLink: 'Voltar ao início'
        });
    }
}

// Exibir detalhes de um negócio
async function exibirDetalhes(req, res) {
    try {
        const negocio = await Negocio.buscarPorId(req.params.id);

        if (!negocio) {
            return exibirMensagem(res, {
                status: 404,
                titulo: 'Negócio não encontrado',
                mensagem: 'O negócio que você está procurando não existe ou não está mais disponível.',
                link: '/negocios',
                textoLink: 'Ver outros negócios'
            });
        }

        const itens = await ProdutoServico.listarPorNegocio(negocio.id);

        return res.render('detalhes-negocio', {
            negocio,
            itens
        });

    } catch (erro) {
        console.error('Erro ao carregar detalhes do negócio:', erro);

        return exibirMensagem(res, {
            status: 500,
            titulo: 'Erro ao carregar detalhes',
            mensagem: 'Não foi possível carregar as informações deste negócio.',
            link: '/negocios',
            textoLink: 'Ver outros negócios'
        });
    }
}

// Atualizar os dados de um negócio
async function atualizarNegocio(req, res) {
    try {
        const dadosFormulario = obterDadosDoFormulario(req.body);

        const erroValidacao = validarDadosNegocio(dadosFormulario);

        if (erroValidacao) {
            return exibirMensagem(res, {
                status: 400,
                titulo: 'Dados inválidos',
                mensagem: erroValidacao,
                link: '/editar-negocio',
                textoLink: 'Voltar à edição'
            });
        }

        const categorias = await Negocio.buscarCategoriaPorNome(
            dadosFormulario.categoria
        );

        if (categorias.length === 0) {
            return exibirMensagem(res, {
                status: 400,
                titulo: 'Categoria não encontrada',
                mensagem: 'A categoria selecionada não está disponível. Verifique o formulário e tente novamente.',
                link: '/editar-negocio',
                textoLink: 'Voltar à edição'
            });
        }

        const dados = {
            nome: dadosFormulario.nome,
            descricao: dadosFormulario.descricao,
            categoriaId: categorias[0].id,
            categoriaOutros: dadosFormulario.categoria === 'Outros'
                ? dadosFormulario.categoriaOutros
                : null,
            whatsapp: dadosFormulario.whatsapp,
            telefone: dadosFormulario.telefone || null,
            emailPublico: dadosFormulario.emailPublico || null,
            cep: dadosFormulario.cep,
            rua: dadosFormulario.rua,
            numero: dadosFormulario.numero,
            complemento: dadosFormulario.complemento || null,
            bairro: dadosFormulario.bairro
        };

        const usuarioId = req.session.usuario.id;
        const negocio = await Negocio.buscarPorUsuarioId(usuarioId);

        if (!negocio) {
            return res.redirect('/teste');
        }

        await Negocio.atualizar(negocio.id, dados, usuarioId);

        return exibirMensagem(res, {
            titulo: 'Alterações salvas!',
            mensagem: 'Os dados do seu negócio foram atualizados com sucesso.',
            tipo: 'sucesso',
            link: '/dashboard',
            textoLink: 'Voltar ao painel'
        });

    } catch (erro) {
        console.error('Erro ao atualizar negócio:', erro);

        return exibirMensagem(res, {
            status: 500,
            titulo: 'Erro ao atualizar',
            mensagem: 'Não foi possível atualizar os dados do seu negócio. Tente novamente.',
            link: '/dashboard',
            textoLink: 'Voltar ao painel'
        });
    }
}

// Excluir o negócio do empreendedor
async function excluirNegocio(req, res) {
    try {
        const usuarioId = req.session.usuario.id;
        const negocio = await Negocio.buscarPorUsuarioId(usuarioId);

        if (!negocio) {
            return res.redirect('/teste');
        }

        await Negocio.excluir(negocio.id, usuarioId);

        return exibirMensagem(res, {
            titulo: 'Negócio excluído!',
            mensagem: 'Seu negócio foi removido do Conecta Bairro.',
            tipo: 'sucesso',
            link: '/cadastro-negocio',
            textoLink: 'Cadastrar outro negócio',
            linkSecundario: '/negocios',
            textoLinkSecundario: 'Explorar outros negócios'
        });

    } catch (erro) {
        console.error('Erro ao excluir negócio:', erro);

        return exibirMensagem(res, {
            status: 500,
            titulo: 'Erro ao excluir',
            mensagem: 'Não foi possível excluir seu negócio. Tente novamente mais tarde.',
            link: '/dashboard',
            textoLink: 'Voltar ao painel'
        });
    }
}

module.exports = {
    cadastrar,
    listar,
    exibirDetalhes,
    atualizarNegocio,
    excluirNegocio
};