import express from "express";
const router_registro = express.Router()

import { buscarRegistros, buscarRegistroEspecifico, inserirRegistro, editarParcialmenteRegistro, editarIntegralmenteRegistro, deletarRegistro } from "../DAO/estacionamento/Registro.js";

router_registro.get('/registros', async (req, res) =>{
    let registros = await buscarRegistros()
    res.json(registros)
})

router_registro.get('/registroEspecifico', async (req, res) =>{
    const {codigo} = req.body
    let registros = await buscarRegistroEspecifico(codigo)
    res.json(registros)
})


router_registro.post('/inserirRegistro', async(req, res) => {
  
    let registros = await inserirRegistro(req.body)

    res.json(registros)
})


router_registro.patch('/editarRegistroParcialmente', async (req, res) =>{
    const {codigo, campo, valor} = req.body
    let registro = await editarParcialmenteRegistro(codigo, campo, valor)
    res.json(registro)
})

router_registro.put('/editarRegistroIntegralmente', async (req, res) =>{
    const {infos, codigo} = req.body
    let registro = await editarIntegralmenteRegistro(infos, codigo)
    res.json(registro)
})

router_registro.delete('/deletarRegistro', async (req, res) =>{
    const {codigo} = req.body
    let registro = await deletarRegistro(codigo)
    res.json(registro)
})

export {router_registro}