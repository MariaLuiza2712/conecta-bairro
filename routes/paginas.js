const express = require('express');

const router = express.Router();

const { verificarLogin, verificarEmpreendedor } = require('../middlewares/autenticacao');

// Página inicial
router.get('/', (req, res) => {
    res.render('inicio', {
        usuario: req.session.usuario || null
    });
});

// Página sobre
router.get('/sobre', (req, res) => {
    console.log('A rota sobre foi acessada!');
    res.send('Página Sobre funcionando!');
});

// Encerrar sessão
router.get('/logout', (req, res) => {
    req.session.destroy((erro) => {
        if (erro) {
            return res.status(500).send('Erro ao encerrar sessão.');
        }

        res.clearCookie('connect.sid');
        res.redirect('/login');
    });
});

// Área acessível a qualquer usuário conectado
router.get('/minha-conta', verificarLogin, (req, res) => {
    res.send(`Olá, ${req.session.usuario.nome}! Você está conectado.`);
});

// Área exclusiva de empreendedores
router.get('/painel-empreendedor', verificarEmpreendedor, (req, res) => {
    res.send(`Bem-vindo ao painel do empreendedor, ${req.session.usuario.nome}!`);
});

module.exports = router;