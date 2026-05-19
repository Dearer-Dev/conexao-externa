import { conexao } from '../conexao.js'

//Buscar todos

async function buscarProprietarios(){
  console.log('DAO de Proprietario')
    const sql = `SELECT * FROM Proprietario;`
    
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

async function buscarProprietarioEspecifico(CPF){
    const sql = `SELECT * FROM Proprietario WHERE CPF = ?`
    
    const conn = await conexao()
    
    try {
        // Executar a consulta
        const [rows, fields] = await conn.query(sql, [CPF]);
        await conn.end()
        return rows
      } catch (err) {
        return err.message
      }
}

//inserir registro

async function inserirProprietario(infos){
    const sql = `INSERT INTO Proprietario (CPF, nome, endereco, telefone, email, genero) VALUES (?, ?, ?, ?, ?, ?)`

    const conn = await conexao()
    
    try {
        
      const valores = [
            infos.CPF,
            infos.nome,
            infos.endereco,
            infos.telefone,
            infos.email,
            infos.genero,
        ]

        const [results] = await conn.query(sql, valores)

        await conn.end()

        return results
        
      } catch (err) {
        return err.message
      }
}

//Editar Parcialmente

async function editarParcialmenteProprietario(CPF, campo, valor){
    const data = [valor, CPF]
    
    const colunasPermitidas = ['nome', 'endereco', 'telefone', 'email', 'genero']; // Adicione as colunas permitidas
    if (!colunasPermitidas.includes(campo)) {
        throw new Error('Coluna inválida');
    }

    const sql = `UPDATE Proprietario set ${campo} = ? WHERE CPF = ? ;`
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

async function editarIntegralmenteProprietario(infos, CPF){

    const sql = `UPDATE Proprietario SET nome = ?, endereco = ?, telefone = ?, email = ?, genero = ? WHERE CPF = ? ;`
    const conn = await conexao()
    
    try {
        // Executar a consulta
        const [results] = await conn.query(sql,[...infos, CPF]);

        await conn.end()
        return results
      } catch (err) {
        return err.message
      }
}

//excluir veiculo

async function deletarProprietario(CPF){

    const conn = await conexao()

    try {

        const [results] = await conn.query(
            `DELETE FROM Proprietario WHERE CPF = ?`,[CPF]
        );

        await conn.end()

        return results

    } catch (err) {

        return err.message

    }
}


export {buscarProprietarios, buscarProprietarioEspecifico, inserirProprietario, editarParcialmenteProprietario, editarIntegralmenteProprietario, deletarProprietario}