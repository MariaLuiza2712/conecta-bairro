
const db = require('../config/db');

// Cadastrar produto ou serviço
async function criar(dados) {
    const [resultado] = await db.execute(`
        INSERT INTO produtos_servicos
        (nome, descricao, preco, tipo, negocio_id)
        VALUES (?, ?, ?, ?, ?)
    `, [
        dados.nome,
        dados.descricao,
        dados.preco,
        dados.tipo,
        dados.negocioId
    ]);

    return resultado.insertId;
}

// Listar produtos e serviços de um negócio
async function listarPorNegocio(negocioId) {
    const [itens] = await db.execute(`
        SELECT *
        FROM produtos_servicos
        WHERE negocio_id = ?
        ORDER BY criado_em DESC
    `, [negocioId]);

    return itens;
}

// Buscar produto ou serviço pelo ID
async function buscarPorId(id, negocioId) {
    const [itens] = await db.execute(`
        SELECT *
        FROM produtos_servicos
        WHERE id = ? AND negocio_id = ?
    `, [id, negocioId]);

    return itens[0] || null;
}

// Excluir produto ou serviço
async function excluir(id, negocioId) {
    const [resultado] = await db.execute(`
        DELETE FROM produtos_servicos
        WHERE id = ? AND negocio_id = ?
    `, [id, negocioId]);

    return resultado.affectedRows;
}


// Atualizar produto ou serviço
async function atualizar(id, negocioId, dados) {
    const [resultado] = await db.execute(`
        UPDATE produtos_servicos
        SET nome = ?, descricao = ?, preco = ?, tipo = ?
        WHERE id = ? AND negocio_id = ?
    `, [
        dados.nome,
        dados.descricao,
        dados.preco,
        dados.tipo,
        id,
        negocioId
    ]);

    return resultado.affectedRows;
}

module.exports = {
    criar,
    listarPorNegocio,
    excluir,
    atualizar,
    buscarPorId
};