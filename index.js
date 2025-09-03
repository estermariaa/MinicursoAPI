import express from "express"

const app = express() // constantes
app.use(express.json())

app.get("/hello", (req, res) => { // dentro do parenteses sao parametros
    res.send("busca todos");
}) // especificando para meu app uma rota get

app.get("/hello/:id", (req, res) => { 
    console.log(req.params.id)
    res.send("busca um só");
})

app.post("/hello", (req, res) => {
    console.log(req.body)
    res.send("Criou algo")
})

app.listen(3000, () => { // abrindo servidor na porta 3000 
    console.log("Escutando na porta 3000")
})

