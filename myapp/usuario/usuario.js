
const { v4: uuidv4 } = require('uuid');
const getConexao = require('../../myapp/conexao')
const { outFormat, OUT_FORMAT_OBJECT } = require('oracledb');

async function salvarUsuario(req, res) {
let conexao = await getConexao()
  try {
    console.log(req)
   const verirficarCpf =  await conexao.execute(`SELECT * FROM USUARIO WHERE cpf = :cpf`,{cpf: req.body.cpf},{ outFormat: OUT_FORMAT_OBJECT })
   if(verirficarCpf.rows.length> 0){
      throw { "status": 400, "message": "CPF já existe!" }
        
   }
    const usuarioRecebido = {
      id: uuidv4(),
      nome: req.body.nome,
      email: req.body.email,
      telefone: req.body.telefone,
      cpf: req.body.cpf,
      cep: req.body.cep,
      data: req.body.data,
      rua: req.body.rua,
      bairro: req.body.bairro,
      numero: req.body.numero,
      cidade: req.body.cidade,
      uf: req.body.uf
    }
    console.log(usuarioRecebido)
    await conexao.execute(` INSERT INTO USUARIO (id, nome, email, telefone, cpf, cep, data, rua, bairro, numero, cidade, uf) 
            VALUES (:id, :nome, :email, :telefone, :cpf, :cep, TO_DATE(:data, 'YYYY-MM-DD'), :rua, :bairro, :numero, :cidade, :uf)`, 
            usuarioRecebido, { autoCommit: true })

    res.json({ "status": 201, "message": "usuario cadastrado!" })
  }catch(erro){
    res.json(erro)
    console.error(erro);
  }finally {
    if (conexao) { 
      await conexao.close()
    }
  }
  

}

async function listarUsuario(req, res)  {
let conexao = await getConexao()
  try{
     console.log(req)
    const resposta = await conexao.execute(`SELECT * FROM USUARIO`,[],{
      outFormat: OUT_FORMAT_OBJECT
    })

    res.json(resposta.rows || [])
    
  }catch(erro){
    console.error(erro);
  }finally {
    if (conexao) { 
      await conexao.close()
    }
  }
}
async function buscarPorId(req, res) {
let conexao = await getConexao()
  try{
    const idProcurado = req.params.id
    const resposta = await conexao.execute(`SELECT * FROM USUARIO WHERE id = :id`,[idProcurado],{
      outFormat: OUT_FORMAT_OBJECT
    })
    console.log(idProcurado)
    console.log(resposta.data)
    res.json(resposta.rows[0])
    
  }catch(erro){
    console.error(erro);
  }finally {
    if (conexao) { 
      await conexao.close()
    }
  }  
}
async function deletarUsuario(req, res){
let conexao = await getConexao()
   try{
    const idDeletar = req.params.id
    const resposta = await conexao.execute(`DELETE FROM USUARIO WHERE id = :id`,[idDeletar],{
      autoCommit: true
    })
    res.json({ "status": 201, "message": "usuario deletado!" })
    
  }catch(erro){
    console.error(erro);
  }finally {
    if (conexao) { 
      await conexao.close()
    }
  }
  
}
async function editarUsuario(req, res){
let conexao = await getConexao()
  try{
console.log(req.body)
    const idEditar = req.params.id
    const dataNasc = new Date(req.body.data)
    dataNasc.setUTCHours(4)
    console.log(dataNasc)
    const usuario = {
      id: idEditar,
      nome: req.body.nome,
      email: req.body.email,
      telefone: req.body.telefone,
      cpf: req.body.cpf,
      cep: req.body.cep,
      data: dataNasc,
      rua: req.body.rua,
      bairro: req.body.bairro,
      numero: req.body.numero,
      cidade: req.body.cidade,
      uf: req.body.uf
    }
console.log(usuario)
const verirficarCpf =  await conexao.execute(`SELECT * FROM USUARIO WHERE cpf = :cpf AND id != :idEditar`, 
      { cpf: req.body.cpf, idEditar: idEditar }, 
      { outFormat: OUT_FORMAT_OBJECT })
console.log(verirficarCpf.rows)
   if(verirficarCpf.rows.length > 0){
      
    res.json({ "status": 400, "message": "CPF já existe!" })   
   }else{
      
    const resposta = await conexao.execute(`UPDATE USUARIO SET ID = :id, TELEFONE = :telefone,
      CPF = :cpf, NOME = :nome, CEP = :cep, EMAIL = :email, DATA = :data, RUA = :rua, BAIRRO = :bairro, NUMERO = :numero, CIDADE = :cidade, UF = :uf WHERE id = :id`,usuario,{
      autoCommit: true
    })
    res.json({ "status": 201, "message": "usuario editado!" })
}
    
  }catch(erro){
    console.error(erro);
  }finally {
    if (conexao) { 
      await conexao.close()
    }
  }
  
}

module.exports = {
    salvarUsuario,
    listarUsuario,
    buscarPorId,
    deletarUsuario,
    editarUsuario
};