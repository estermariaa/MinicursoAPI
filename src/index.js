import express from "express"

import userRouter from "./user/user-controller.js"

const app = express() // constantes
app.use(express.json())

app.use("/user", userRouter)

app.listen(3000, () => { // abrindo servidor na porta 3000 
    console.log("Escutando na porta 3000")
})

