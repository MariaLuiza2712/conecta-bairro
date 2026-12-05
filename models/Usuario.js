
const db = require('../config/db');

// Cadastrar um usuário
async function criar(dados) {
    const [resultado] = await db.execute(
        `INSERT INTO usuarios (nome, email, senha, tipo)
         VALUES (?, ?, ?, ?)`,
        [
            dados.nome,
            dados.email,
            dados.senha,
            dados.tipo
        ]
    );

    return resultado.insertId;
}

// Buscar usuário pelo e-mail
async function buscarPorEmail(email) {
    const [usuarios] = await db.execute(
        `SELECT id, nome, email, senha, tipo
         FROM usuarios
         WHERE email = ?
         LIMIT 1`,
        [email]
    );

    return usuarios[0] || null;
}

module.exports = {
    criar,
    buscarPorEmail
};
