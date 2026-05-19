import { conexao } from '../conexao.js'

//Buscar todos

async function buscarRegistros(){
  console.log('DAO de Registro')
    const sql = `SELECT * FROM Registro;`
    
    const conn = await conexao()
    try {
        // Executar a consulta
        const [rows, fields] = await conn.query(sql);
        await conn.end()
        return rows
      } catch (err) {
        return err.message
      }
}

//Buscar especifico

async function buscarRegistroEspecifico(codigo){
    const sql = `SELECT * FROM Registro WHERE codigo = ?`
    
    const conn = await conexao()
    
    try {
        // Executar a consulta
        const [rows, fields] = await conn.query(sql, [codigo]);
        await conn.end()
        return rows
      } catch (err) {
        return err.message
      }
}

//inserir registro

async function inserirRegistro(infos){
    const sql = `INSERT INTO Registro (codigo, dataEntrada, horarioEntrada, dataSaida, horarioSaida, status, id_proprietario, id_vaga, placa_veiculo) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`

    const conn = await conexao()
    
    try {
        
      const valores = [
            infos.codigo,
            infos.dataEntrada,
            infos.horarioEntrada,
            infos.dataSaida,
            infos.horarioSaida,
            infos.status,
            infos.id_proprietario,
            infos.id_vaga,
            infos.placa_veiculo
        ]

        const [results] = await conn.query(sql, valores)

        await conn.end()

        return results
        
      } catch (err) {
        return err.message
      }
}

//Editar Parcialmente

async function editarParcialmenteRegistro(codigo, campo, valor){
    const data = [valor, codigo]
    
    const colunasPermitidas = ['dataEntrada', 'horarioEntrada', 'dataSaida', 'horarioSaida', 'status', 'id_proprietario', 'id_vaga', 'placa_veiculo']; // Adicione as colunas permitidas
    if (!colunasPermitidas.includes(campo)) {
        throw new Error('Coluna inválida');
    }

    const sql = `UPDATE Registro set ${campo} = ? WHERE codigo = ? ;`
    const conn = await conexao()
    
    try {
        // Executar a consulta
        const [results] = await conn.query(sql, data);

        await conn.end()
        return results
      } catch (err) {
        return err.message
      }
}

//Editar Integralmente

async function editarIntegralmenteRegistro(infos, codigo){

    const sql = `UPDATE Registro SET dataEntrada = ?, horarioEntrada = ?, dataSaida = ?, horarioSaida = ?, status = ?, id_proprietario = ?, id_vaga = ?, placa_veiculo = ? WHERE codigo = ? ;`
    const conn = await conexao()
    
    try {
        // Executar a consulta
        const [results] = await conn.query(sql,[...infos, codigo]);

        await conn.end()
        return results
      } catch (err) {
        return err.message
      }
}

//excluir registro

async function deletarRegistro(codigo){

    const conn = await conexao()

    try {

        const [results] = await conn.query(
            `DELETE FROM Registro WHERE codigo = ?`,[codigo]
        );

        await conn.end()

        return results

    } catch (err) {

        return err.message

    }
}


export {buscarRegistros, buscarRegistroEspecifico, inserirRegistro, editarParcialmenteRegistro, editarIntegralmenteRegistro, deletarRegistro}