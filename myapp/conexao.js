
const oracledb = require('oracledb')
const config = {
  user: 'conrado',
  password: '12345',
  connectString: 'localhost:1521/XEPDB1'
}


async function getConexao (empId) {
  try{
   return  conn = await oracledb.getConnection(config)
  }catch(e){
    console.error('falha ao abrir conexao: '+e)
  }
}

module.exports = getConexao

