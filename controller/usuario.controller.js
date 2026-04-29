const Usuario = require('../models/Usuario')

const cadastrar = async (req, res) => {
    const valores = req.body
    console.log('Dados do front = ',valores)

    try{
        await Usuario.create(valores)
        res.status(201).json({message: 'Usuario cadastrado com sucesso!'})
    }catch(err){
        res.status(500).json({message: 'Não foi possivel cadastrar o Usuario!'})
        console.error('Não foi possivel cadastrar o Usuario!',err)
    }
}

const listar = async (req,res) => {
       try{
        const usuarios = await Usuario.findAll()
        res.status(200).json({message: 'Usuario listado com sucesso!'})
    }catch(err){
        res.status(500).json({message: 'Não foi possivel listar o Usuario!'})
        console.error('Não foi possivel listar o Usuario!',err)
    }
}

module.exports = {cadastrar, listar}