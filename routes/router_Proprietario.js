import express from "express";
const router_proprietario = express.Router()

import { buscarProprietarios, buscarProprietarioEspecifico, inserirProprietario, editarParcialmenteProprietario, editarIntegralmenteProprietario, deletarProprietario } from "../DAO/estacionamento/Poprietarios.js";

router_proprietario.get('/proprietarios', async (req, res) =>{
    let proprietario = await buscarProprietarios()
    res.json(proprietario)
})

router_proprietario.get('/proprietarioEspecifico', async (req, res) =>{
    const {CPF} = req.body
    let proprietario = await buscarProprietarioEspecifico(CPF)
    res.json(proprietario)
})

router_proprietario.post('/inserirProprietario', async(req, res) => {
  
    let proprietario = await inserirProprietario(req.body)

    res.json(proprietario)
})


router_proprietario.patch('/editarProprietarioParcialmente', async (req, res) =>{
    const {CPF, campo, valor} = req.body
    let proprietario = await editarParcialmenteProprietario(CPF, campo, valor)
    res.json(proprietario)
})

router_proprietario.put('/editarProprietarioIntegralmente', async (req, res) =>{
    const {infos, CPF} = req.body
    let proprietario = await editarIntegralmenteProprietario(infos, CPF)
    res.json(proprietario)
})

router_proprietario.delete('/deletarProprietario', async (req, res) =>{
    const {CPF} = req.body
    let proprietario = await deletarProprietario(CPF)
    res.json(proprietario)
})
    

export {router_proprietario}