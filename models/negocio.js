
const db = require('../config/db');

// Buscar uma categoria pelo nome
async function buscarCategoriaPorNome(categoria) {
    const [categorias] = await db.execute(
        'SELECT id FROM categorias WHERE nome = ?',
        [categoria]
    );

    return categorias;
}

// Listar todas as categorias
async function listarCategorias() {
    const [categorias] = await db.query(
        'SELECT id, nome FROM categorias ORDER BY nome'
    );

    return categorias;
}

// Listar bairros cadastrados
async function listarBairros() {
    const [bairros] = await db.query(`
        SELECT DISTINCT bairro
        FROM negocios
        WHERE bairro IS NOT NULL AND bairro <> ''
        ORDER BY bairro
    `);

    return bairros;
}

// Cadastrar um negócio
async function criar(dados) {
    const [resultado] = await db.execute(
        `INSERT INTO negocios (
            nome, descricao, categoria_id, categoria_outros,
            whatsapp, telefone, email_publico,
            cep, rua, numero, complemento, bairro, usuario_id
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            dados.nome,
            dados.descricao,
            dados.categoriaId,
            dados.categoriaOutros,
            dados.whatsapp,
            dados.telefone,
            dados.emailPublico,
            dados.cep,
            dados.rua,
            dados.numero,
            dados.complemento,
            dados.bairro,
            dados.usuarioId
        ]
    );

    return resultado.insertId;
}

// Listar todos os negócios com opção de pesquisa por nome e categoria
async function listarTodos(termo = '', categoriaId = '', bairro = '') {
    let sql = `
    SELECT
        n.id,
        n.nome,
        n.descricao,
        c.nome AS categoria,
        n.bairro,
        n.whatsapp
    FROM negocios n
    INNER JOIN categorias c
        ON n.categoria_id = c.id
    WHERE (
        n.nome LIKE ?
        OR EXISTS (
            SELECT 1
            FROM produtos_servicos ps
            WHERE ps.negocio_id = n.id
            AND ps.nome LIKE ?
        )
    )
`;

    const parametros = [`%${termo}%`, `%${termo}%`];

    if (categoriaId !== '') {
        sql += ' AND n.categoria_id = ?';
        parametros.push(categoriaId);
    }

    if (bairro !== '') {
    sql += ' AND n.bairro = ?';
    parametros.push(bairro);
    }

    sql += ' ORDER BY n.criado_em DESC';

    const [negocios] = await db.query(sql, parametros);

    return negocios;
}


// Buscar negócio pelo ID do empreendedor
async function buscarPorUsuarioId(usuarioId) {
    const [negocios] = await db.execute(`
        SELECT
            n.*,
            c.nome AS categoria
        FROM negocios n
        INNER JOIN categorias c
            ON n.categoria_id = c.id
        WHERE n.usuario_id = ?
        LIMIT 1
    `, [usuarioId]);

    return negocios[0] || null;
}

// Buscar negócio pelo ID
async function buscarPorId(id) {
    const [negocios] = await db.execute(`
        SELECT
            n.*,
            c.nome AS categoria
        FROM negocios n
        INNER JOIN categorias c
            ON n.categoria_id = c.id
        WHERE n.id = ?
        LIMIT 1
    `, [id]);

    return negocios[0] || null;
}

// Atualizar os dados de um negócio
async function atualizar(id, dados, usuarioId) {
    const [resultado] = await db.execute(`
        UPDATE negocios
        SET
            nome = ?,
            descricao = ?,
            categoria_id = ?,
            categoria_outros = ?,
            whatsapp = ?,
            telefone = ?,
            email_publico = ?,
            cep = ?,
            rua = ?,
            numero = ?,
            complemento = ?,
            bairro = ?
        WHERE id = ? AND usuario_id = ?
    `, [
        dados.nome,
        dados.descricao,
        dados.categoriaId,
        dados.categoriaOutros,
        dados.whatsapp,
        dados.telefone,
        dados.emailPublico,
        dados.cep,
        dados.rua,
        dados.numero,
        dados.complemento,
        dados.bairro,
        id,
        usuarioId
    ]);

    return resultado.affectedRows;
}

// Excluir um negócio
async function excluir(id, usuarioId) {
    const [resultado] = await db.execute(
        'DELETE FROM negocios WHERE id = ? AND usuario_id = ?',
        [id, usuarioId]
    );

    return resultado.affectedRows;
}

module.exports = {
    buscarCategoriaPorNome,
    listarCategorias,
    listarBairros,
    criar,
    listarTodos,
    buscarPorUsuarioId,
    buscarPorId,
    atualizar,
    excluir
};