
const path = require('path');
const bcrypt = require('bcrypt');
const Usuario = require('../models/Usuario');
const Negocio = require('../models/negocio');

// Exibir mensagem padronizada
function exibirMensagem(res, dados, status = 200) {
    return res.status(status).render('mensagem', dados);
}

// Exibir formulário de cadastro
function exibirCadastro(req, res) {
    res.sendFile(path.join(__dirname, '..', 'cadastro-empreendedor.html'));
}

// Cadastrar empreendedor
async function cadastrar(req, res) {
    try {
        const nome = (req.body.nome || '').trim();
        const email = (req.body.email || '').trim();
        const senha = req.body.senha || '';
        const confirmarSenha = req.body.confirmar_senha || '';

        if (!nome || !email || !senha || !confirmarSenha) {
            return exibirMensagem(res, {
                titulo: 'Campos incompletos',
                mensagem: 'Por favor, preencha todos os campos do cadastro.',
                tipo: 'erro',
                link: '/cadastro-empreendedor',
                textoLink: 'Voltar ao cadastro'
            }, 400);
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return exibirMensagem(res, {
                titulo: 'E-mail inválido',
                mensagem: 'Confira o endereço de e-mail informado e tente novamente.',
                tipo: 'erro',
                link: '/cadastro-empreendedor',
                textoLink: 'Voltar ao cadastro'
            }, 400);
        }

        if (senha.length < 8) {
            return exibirMensagem(res, {
                titulo: 'Senha muito curta',
                mensagem: 'Sua senha precisa ter pelo menos 8 caracteres.',
                tipo: 'erro',
                link: '/cadastro-empreendedor',
                textoLink: 'Voltar ao cadastro'
            }, 400);
        }

        if (senha !== confirmarSenha) {
            return exibirMensagem(res, {
                titulo: 'As senhas não coincidem',
                mensagem: 'Confira os dois campos de senha e tente novamente.',
                tipo: 'erro',
                link: '/cadastro-empreendedor',
                textoLink: 'Voltar ao cadastro'
            }, 400);
        }

        const senhaHash = await bcrypt.hash(senha, 10);

        await Usuario.criar({
            nome,
            email,
            senha: senhaHash,
            tipo: 'empreendedor'
        });

        return exibirMensagem(res, {
            titulo: 'Conta criada com sucesso!',
            mensagem: 'Seu cadastro foi realizado. Agora você já pode entrar e divulgar seu negócio.',
            tipo: 'sucesso',
            link: '/login',
            textoLink: 'Entrar na minha conta',
            linkSecundario: '/',
            textoLinkSecundario: 'Voltar para o início'
        });

    } catch (erro) {
        if (erro.code === 'ER_DUP_ENTRY') {
            return exibirMensagem(res, {
                titulo: 'E-mail já cadastrado',
                mensagem: 'Este endereço de e-mail já possui uma conta. Tente entrar ou utilize outro e-mail.',
                tipo: 'erro',
                link: '/login',
                textoLink: 'Ir para o login',
                linkSecundario: '/cadastro-empreendedor',
                textoLinkSecundario: 'Tentar outro cadastro'
            }, 409);
        }

        console.error('Erro ao cadastrar empreendedor:', erro);

        return exibirMensagem(res, {
            titulo: 'Não foi possível realizar o cadastro',
            mensagem: 'Ocorreu um problema inesperado. Tente novamente mais tarde.',
            tipo: 'erro',
            link: '/cadastro-empreendedor',
            textoLink: 'Voltar ao cadastro'
        }, 500);
    }
}

// Exibir formulário de login
function exibirLogin(req, res) {
    res.sendFile(path.join(__dirname, '..', 'login.html'));
}

// Realizar login
async function login(req, res) {
    try {
        const email = (req.body.email || '').trim();
        const senha = req.body.senha || '';

        if (!email || !senha) {
            return res.redirect('/login?erro=credenciais');
        }

        const usuario = await Usuario.buscarPorEmail(email);

        if (!usuario) {
            return res.redirect('/login?erro=credenciais');
        }

        const senhaCorreta = await bcrypt.compare(senha, usuario.senha);

        if (!senhaCorreta) {
            return res.redirect('/login?erro=credenciais');
        }

        await new Promise((resolve, reject) => {
            req.session.regenerate((erro) => {
                if (erro) reject(erro);
                else resolve();
            });
        });

        req.session.usuario = {
            id: usuario.id,
            nome: usuario.nome,
            email: usuario.email,
            tipo: usuario.tipo
        };

        await new Promise((resolve, reject) => {
            req.session.save((erro) => {
                if (erro) reject(erro);
                else resolve();
            });
        });

        if (usuario.tipo === 'empreendedor') {
            const negocio = await Negocio.buscarPorUsuarioId(usuario.id);

            if (negocio) {
                return res.redirect('/dashboard');
            }

            return res.redirect('/cadastro-negocio');
        }

        return res.redirect('/');

    } catch (erro) {
        console.error('Erro no login:', erro);
        return res.redirect('/login?erro=servidor');
    }
}

module.exports = {
    exibirCadastro,
    cadastrar,
    exibirLogin,
    login
};
