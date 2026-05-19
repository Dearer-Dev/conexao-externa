import { conexao } from '../conexao.js'

//Buscar todos

async function buscarVagas(){
  console.log('DAO de Vaga')
    const sql = `SELECT * FROM Vaga;`
    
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

async function buscarVagaEspecifica(id_vaga){
    const sql = `SELECT * FROM Vaga WHERE id_vaga = ?`
    
    const conn = await conexao()
    
    try {
        // Executar a consulta
        const [rows, fields] = await conn.query(sql, [id_vaga]);
        await conn.end()
        return rows
      } catch (err) {
        return err.message
      }
}

//inserir registro

async function inserirVaga(infos){
    const sql = `INSERT INTO Vaga (id_vaga, tipo, status) VALUES (?, ?, ?)`

    const conn = await conexao()
    
    try {
        
      const valores = [
            infos.id_vaga,
            infos.tipo,
            infos.status,
        ]

        const [results] = await conn.query(sql, valores)

        await conn.end()

        return results
        
      } catch (err) {
        return err.message
      }
}

//Editar Parcialmente

async function editarParcialmenteVaga(id_vaga, campo, valor){
    const data = [valor, id_vaga]
    
    const colunasPermitidas = ['tipo', 'valor']; // Adicione as colunas permitidas
    if (!colunasPermitidas.includes(campo)) {
        throw new Error('Coluna inválida');
    }

    const sql = `UPDATE Vaga set ${campo} = ? WHERE id_vaga = ? ;`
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

async function editarIntegralmenteVaga(infos, id_vaga){

    const sql = `UPDATE Vaga SET tipo = ?, status = ? WHERE id_vaga = ? ;`
    const conn = await conexao()
    
    try {
        // Executar a consulta
        const [results] = await conn.query(sql,[...infos, id_vaga]);

        await conn.end()
        return results
      } catch (err) {
        return err.message
      }
}

//excluir veiculo

async function deletarVaga(id_vaga){

    const conn = await conexao()

    try {

        const [results] = await conn.query(
            `DELETE FROM Vaga WHERE id_vaga = ?`,[id_vaga]
        );

        await conn.end()

        return results

    } catch (err) {

        return err.message

    }
}


export {buscarVagas, buscarVagaEspecifica, inserirVaga, editarParcialmenteVaga, editarIntegralmenteVaga,deletarVaga}