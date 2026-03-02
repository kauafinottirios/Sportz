import express from "express";

const app = express();
const port = 8000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Servidor funcionando!");
});

app.list(port, () => {
    console.log("servidor rodando na porta:", port);
});
