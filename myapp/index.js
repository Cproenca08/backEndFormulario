const express = require('express');
const cors = require('cors');
const oracledb = require('oracledb')
const { 
    salvarUsuario, 
    listarUsuario, 
    buscarPorId, 
    deletarUsuario, 
    editarUsuario 
} = require('./usuario/usuario');
const {
  salvarLogin,
  verificarLogin
} = require('./login/logins')
const {autenticarToken} = require('./verificarToken')
const { outFormat, OUT_FORMAT_OBJECT } = require('oracledb');
const app = express();
const port = 3000;
app.use(cors());
app.use(express.json());

app.post('/usuarios/',autenticarToken, salvarUsuario);

app.get('/usuarios',autenticarToken, listarUsuario);

app.get('/usuarios/:id',autenticarToken, buscarPorId);

app.delete('/usuarios/:id',autenticarToken, deletarUsuario);

app.patch('/usuarios/:id',autenticarToken, editarUsuario);

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});

app.post('/login/', salvarLogin);
app.post('/logar/', verificarLogin);