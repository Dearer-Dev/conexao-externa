import express from "express";
const router_veiculo = express.Router()

import { buscarVeiculos, buscarVeiculoEspecifico, editarParcialmenteVeiculo, editarIntegralmenteVeiculo, deletarVeiculo, inserirVeiculo } from "../DAO/estacionamento/Veiculos.js";

router_veiculo.get('/veiculos', async (req, res) =>{
    let veiculos = await buscarVeiculos()
    res.json(veiculos)
})

router_veiculo.post('/inserirVeiculo', async(req, res) => {
  
    let veiculo = await inserirVeiculo(req.body)

    res.json(veiculo)
})

router_veiculo.get('/veiculoEspecifico', async (req, res) =>{
    const {placa} = req.body
    let veiculo = await buscarVeiculoEspecifico(placa)
    res.json(veiculo)
})

router_veiculo.patch('/editarVeiculoParcialmente', async (req, res) =>{
    const {placa, campo, valor} = req.body
    let veiculo = await editarParcialmenteVeiculo(placa, campo, valor)
    res.json(veiculo)
})

router_veiculo.put('/editarVeiculoIntegralmente', async (req, res) =>{
    const {infos, placa} = req.body
    let veiculo = await editarIntegralmenteVeiculo(infos, placa)
    res.json(veiculo)
})

router_veiculo.delete('/deletarVeiculo', async (req, res) =>{
    const {placa} = req.body
    let veiculo = await deletarVeiculo(placa)
    res.json(veiculo)
})

export {router_veiculo}