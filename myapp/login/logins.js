
const getConexao = require('../../myapp/conexao')
const { outFormat, OUT_FORMAT_OBJECT } = require('oracledb');
const jwt = require('jsonwebtoken')

const senha = '1234'
async function salvarLogin(req, res) {
  let conexao = await getConexao()
  try {
    
    const verirficaremail = await conexao.execute(`SELECT * FROM LOGIN WHERE email = :email`, { email: req.body.email }, { outFormat: OUT_FORMAT_OBJECT })
    if (verirficaremail.rows.length > 0) {
      throw { "status": 400, "message": "Usuario já existe!" }
    }
    const usuarioRecebido = {
      nome: req.body.nome,
      email: req.body.email,
      senha: req.body.senha
    }
    console.log(usuarioRecebido)
    await conexao.execute(` INSERT INTO LOGIN (nome, email, senha) 
            VALUES ( :nome, :email, :senha)`,
      usuarioRecebido, { autoCommit: true })

    res.json({ "status": 201, "message": "usuario cadastrado!" })
  } catch (erro) {
    res.json(erro)
    console.error(erro);
  } finally {
    if (conexao) {
      await conexao.close()
    }
  }
}

async function verificarLogin(req, res) {
  let conexao = await getConexao()
  try {
    const verirficarLogin = await conexao.execute(`SELECT * FROM LOGIN WHERE email = :email AND senha = :senha`, { email: req.body.email, senha: req.body.senha }, { outFormat: OUT_FORMAT_OBJECT })
    if (verirficarLogin.rows.length > 0) {
      const usuarioEncontrado = verirficarLogin.rows[0]
      
      const token = jwt.sign({email: usuarioEncontrado.EMAIL,senha:usuarioEncontrado.SENHA},senha, {expiresIn:"30m"})
      res.json({
        auth: true,
        token: token,
        usuario: {
          nome: usuarioEncontrado.NOME,
          email: usuarioEncontrado.EMAIL
        }
      })
    }else{
      res.json({ "status": 401, "message": "senha ou email incorreto!" })
    }
  } catch (erro) {
    res.json(erro)
    console.error(erro);
  } finally {
    if (conexao) {
      await conexao.close()
    }
  }
}
module.exports = {
  salvarLogin,
  verificarLogin
}
const teste = 'lalalalaal'
console.log(teste)

