import express from "express";
const router_vaga = express.Router()

import { buscarVagas, buscarVagaEspecifica, inserirVaga, editarParcialmenteVaga, editarIntegralmenteVaga, deletarVaga } from "../DAO/estacionamento/Vaga.js";

router_vaga.get('/vagas', async (req, res) =>{
    let vaga = await buscarVagas()
    res.json(vaga)
})

router_vaga.get('/vagaEspecifica', async (req, res) =>{
    const {id_vaga} = req.body
    let vaga = await buscarVagaEspecifica(id_vaga)
    res.json(vaga)
})

router_vaga.post('/inserirVaga', async(req, res) => {
  
    let vaga = await inserirVaga(req.body)

    res.json(vaga)
})


router_vaga.patch('/editarVagaParcialmente', async (req, res) =>{
    const {id_vaga, campo, valor} = req.body
    let vaga = await editarParcialmenteVaga(id_vaga, campo, valor)
    res.json(vaga)
})

router_vaga.put('/editarVagaIntegralmente', async (req, res) =>{
    const {infos, id_vaga} = req.body
    let vaga = await editarIntegralmenteVaga(infos, id_vaga)
    res.json(vaga)
})

router_vaga.delete('/deletarVaga', async (req, res) =>{
    const {id_vaga} = req.body
    let vaga = await deletarVaga(id_vaga)
    res.json(vaga)
})
    

export {router_vaga}