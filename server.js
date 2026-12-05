
require('dotenv').config();

const path = require('path');
const express = require('express');
const session = require('express-session');

const db = require('./config/db');

const app = express();

if (!process.env.SESSION_SECRET) {
    throw new Error('A variável SESSION_SECRET não foi definida no arquivo .env');
}

// Verificar conexão com o banco de dados
db.query('SELECT 1')
    .then(() => {
        console.log('Conexão com MySQL realizada com sucesso!');
    })
    .catch((erro) => {
        console.log('Erro ao conectar com MySQL:', erro.message);
    });

// Configurações do Express
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res, next) => {
    console.log('Uma requisição foi recebida!');
    next();
});

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Configuração para hospedagem com HTTPS
if (process.env.NODE_ENV === 'production') {
    app.set('trust proxy', 1);
}

// Configuração das sessões
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 1000 * 60 * 60 * 2
    }
}));

// Rotas
const paginas = require('./routes/paginas');
const negocios = require('./routes/negocios');
const usuarios = require('./routes/usuarios');
const produtosServicosRoutes = require('./routes/produtosServicos');

app.use('/', paginas);
app.use('/', negocios);
app.use('/', usuarios);
app.use(produtosServicosRoutes);

// Inicialização do servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor funcionando na porta ${PORT}`);
    console.log(`Acesse: http://localhost:${PORT}`);
});
