
import express from 'express'; 
import { PrismaClient } from '@prisma/client'; 

const prisma = new PrismaClient(); 
const app = express();

app.use(express.json());

const PORT = 8080;

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`); 
});




const users = []

app.post('/usuarios', async (req,res) => {
    

    await prisma.user.create({
        data: {
            email: req.body.email,
            name: req.body.name,
            age: req.body.age
        }
    })

    users.push(req.body)

    res.send('Boa mano')

    res.status(201).json(req.body)

})

app.get('/usuarios', async (req,res) => {

     let users1 = []

     if(req.query){
        users1 = await prisma.user.findMany({
            where: {
                name: req.query.name
            }
        })

     } else {
        users1 = await prisma.user.findMany()

     }

    const users = await prisma.user.findMany()
    res.status(200).json(users)
})

app.put ('/usuarios:id', async (req,res) => {
    await prisma.user.update({
        
        where: {
            id: req.params.id

        },

        data:{
        email: req.body.email,
        name: req.body.name,
        age: req.body.age
        }
    })
})

app.delete('/usuarios/:id', async (req, res) => {
    await prisma.user.delete({
        where: {
            id: req.params.id
        }
    })
    res.status(200).json({message: "usuario deletado com Sucesso"})
})

app.listen(8080)

