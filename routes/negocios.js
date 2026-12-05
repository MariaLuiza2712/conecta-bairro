
const express = require('express');
const path = require('path');

const router = express.Router();

console.log('ARQUIVO routes/negocios.js FOI CARREGADO!');

const negociosController = require('../controllers/negociosController');
const dashboardController = require('../controllers/dashboardController');

const { verificarEmpreendedor } = require('../middlewares/autenticacao');

console.log('VERIFICAÇÃO DOS CONTROLLERS:');
console.log('verificarEmpreendedor:', typeof verificarEmpreendedor);
console.log('exibirDashboard:', typeof dashboardController.exibirDashboard);
console.log('exibirEdicao:', typeof dashboardController.exibirEdicao);
console.log('cadastrar:', typeof negociosController.cadastrar);

// Cadastro do negócio
router.get('/cadastro-negocio', verificarEmpreendedor, (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'teste.html'));
});

// Compatibilidade com a rota antiga
router.get('/teste', verificarEmpreendedor, (req, res) => {
    res.redirect('/cadastro-negocio');
});

router.post('/cadastro-negocio', verificarEmpreendedor, negociosController.cadastrar);
router.post('/cadastro-teste', verificarEmpreendedor, negociosController.cadastrar);

// Dashboard
router.get('/dashboard', verificarEmpreendedor, dashboardController.exibirDashboard);

router.get('/teste-rota', (req, res) => {
    return res.send('Estou acessando o arquivo routes/negocios.js!');
});

// Edição do negócio
router.get('/editar-negocio', verificarEmpreendedor, (req, res) => {
    console.log('ROTA DE EDIÇÃO FOI ACESSADA!');
    return dashboardController.exibirEdicao(req, res);
});
router.post('/editar-negocio', verificarEmpreendedor, negociosController.atualizarNegocio);

// Exclusão do negócio
router.post('/excluir-negocio', verificarEmpreendedor, negociosController.excluirNegocio);

// Catálogo público
router.get('/negocios', negociosController.listar);
router.get('/negocios/:id', negociosController.exibirDetalhes);

module.exports = router;
