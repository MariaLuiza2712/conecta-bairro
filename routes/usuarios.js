
const express = require('express');

const router = express.Router();

const usuariosController = require('../controllers/usuariosController');

// Exibir formulário de cadastro
router.get('/cadastro-empreendedor', usuariosController.exibirCadastro);

// Processar cadastro
router.post('/cadastro-empreendedor', usuariosController.cadastrar);

// Exibir formulário de login
router.get('/login', usuariosController.exibirLogin);

// Processar login
router.post('/login', usuariosController.login);

module.exports = router;
