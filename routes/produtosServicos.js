
const express = require('express');
const router = express.Router();

const produtoServicoController = require('../controllers/produtosServicosController');
const { verificarEmpreendedor } = require('../middlewares/autenticacao');

// Cadastrar produto ou serviço
router.post('/produtos-servicos', verificarEmpreendedor, produtoServicoController.cadastrar);

// Excluir produto ou serviço
router.post('/produtos-servicos/:id/excluir', verificarEmpreendedor, produtoServicoController.excluir);

// Exibir formulário de edição
router.get('/produtos-servicos/:id/editar', verificarEmpreendedor, produtoServicoController.exibirEdicao);

// Salvar alterações
router.post('/produtos-servicos/:id/editar', verificarEmpreendedor, produtoServicoController.atualizar);

module.exports = router;
