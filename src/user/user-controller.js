import { Router } from "express"

const router = new Router()

router.get("/", (req, res) => { // dentro do parenteses sao parametros
    res.send("busca todos");
}) // especificando para meu app uma rota get

router.get("/:id", (req, res) => { 
    const id = req.params.id
    res.send("busca um só" + id);
})

router.post("/", (req, res) => {
    const body = JSON.stringify(req.body)
    res.send("Criou algo" + body)
})

router.put("/:id", (req, res) => {
    const id = req.params.id
    const body = JSON.stringify(req.body)
    res.send("Atualizei tudo " + id + " " + body)
})

router.patch("/:id", (req, res) => {
    const id = req.params.id
    const body = JSON.stringify(req.body)
    res.send("Atualizei parcial " + id + " " + body)
})

router.delete("/:id", (req, res) => {
    const id = req.params.id
    res.send("Deletei " + id)
})

export default router
//teste