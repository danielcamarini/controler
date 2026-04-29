const exepress = require('express')
const app = exepress()
const cors = require('cors')

const conn = require('./db/conn')
const usuarioController = require('./controller/usuario.controller')



const hostname = 'localhost'
const PORT = 3000

// ---------middleware-----------------
app.use(exepress.urlencoded({extended: false}))
app.use(exepress.json())
app.use(cors())

//-----------------------rotas---------------------------------
app.post('/usuario', usuarioController.cadastrar)
app.get('/usuarios', usuarioController.listar)

app.get('/', (req,res)=>{
    res.status(200).json({message:'Aplicação rodando!'})
})

//------------- server---------------------------------------
conn.sync()
.then(()=>{
    app.listen(PORT, hostname, ()=>{
        console.log(`Servidor rodando em ${hostname}:${PORT}`)
    })
})
.catch((err)=>{
    console.error('Erro ao conectar com o Banco de Dados', err)
})



