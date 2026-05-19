import { conexao } from '../conexao.js'

//Buscar todos

async function buscarVeiculos(){
  console.log('DAO de Veiculo')
    const sql = `SELECT * FROM Veiculo;`
    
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

async function buscarVeiculoEspecifico(placa){
    const sql = `SELECT * FROM Veiculo WHERE placa = ?`
    
    const conn = await conexao()
    
    try {
        // Executar a consulta
        const [rows, fields] = await conn.query(sql, [placa]);
        await conn.end()
        return rows
      } catch (err) {
        return err.message
      }
}

//inserir registro

async function inserirVeiculo(infos){
    const sql = `INSERT INTO Veiculo (placa, modelo, ano, cor, tipo, marca, cpf_proprietario) VALUES (?, ?, ?, ?, ?, ?, ?)`

    const conn = await conexao()
    
    try {
        
      const valores = [
            infos.placa,
            infos.modelo,
            infos.ano,
            infos.cor,
            infos.tipo,
            infos.marca,
            infos.cpf_proprietario
        ]

        const [results] = await conn.query(sql, valores)

        await conn.end()

        return results
        
      } catch (err) {
        return err.message
      }
}

//Editar Parcialmente

async function editarParcialmenteVeiculo(placa, campo, valor){
    const data = [valor, placa]
    
    const colunasPermitidas = ['modelo', 'ano', 'cor', 'tipo']; // Adicione as colunas permitidas
    if (!colunasPermitidas.includes(campo)) {
        throw new Error('Coluna inválida');
    }

    const sql = `UPDATE Veiculo set ${campo} = ? WHERE placa = ? ;`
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

async function editarIntegralmenteVeiculo(infos, placa){

    const sql = `UPDATE Veiculo SET modelo = ?, ano = ?, cor = ?, tipo = ?, marca = ? WHERE placa = ? ;`
    const conn = await conexao()
    
    try {
        // Executar a consulta
        const [results] = await conn.query(sql,[...infos, placa]);

        await conn.end()
        return results
      } catch (err) {
        return err.message
      }
}

//excluir veiculo

async function deletarVeiculo(placa){

    const conn = await conexao()

    try {

        await conn.query(
            `DELETE FROM Registro WHERE placa_veiculo = ?`,
            [placa]
        );

        const [results] = await conn.query(
            `DELETE FROM Veiculo WHERE placa = ?`,
            [placa]
        );

        await conn.end()

        return results

    } catch (err) {

        return err.message

    }
}


export {buscarVeiculos, inserirVeiculo, buscarVeiculoEspecifico, editarParcialmenteVeiculo, editarIntegralmenteVeiculo, deletarVeiculo}