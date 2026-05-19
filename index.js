import express from 'express'
import dotenv from 'dotenv'
import {conexao, testarConexao} from './DAO/conexao.js'

const app = express()
app.use(express.json())
app.use(express.Router())

import { router_veiculo } from './routes/router_Veiculo.js'
import { router_proprietario } from './routes/router_Proprietario.js'
import { router_vaga } from './routes/router_Vaga.js'
import { router_registro } from './routes/router_Registro.js'

app.use('/', router_veiculo)
app.use('/', router_proprietario)
app.use('/', router_vaga)
app.use('/', router_registro)

app.listen(process.env.PORTA, () =>{
    console.log(`Operando na porta ${process.env.PORTA}`),
    testarConexao(conexao())
})