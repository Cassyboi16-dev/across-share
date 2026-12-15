const express = require("express");
const cors = require("cors");
const app = express();
// const path = require("path")
const PORT = 3001;


app.use(cors())
app.use(express.json());
// app.use(express.static(path.join(__dirname, "/app")))



const ideas = []

app.get("/", (req, res) => {
    res.status(200).send('Hello')
})
app.get("/api/data", (req, res) => {
    res.status(200).json({
        message: "These contains all apis on " + "localhost:" + PORT,
        timestamp: new Date().toUTCString(),
        content: "This page is restricted for anyone who intends to steal data YOU SHALL NOT PASS!"

    })
})


app.post("/api/ideas", (req, res) => {
    const {title, body} = req.body
    let id;
    if(ideas.length > 0){
        ideas[ideas.length - 1].id + 1
        id = 1
    }

    

    if(!title || !body){
      return  res.status(400).json("Add an idea")
    }
    let newIdeas = {title, body, id}
    ideas.push(newIdeas)
    res.status(201).json(newIdeas)
})

app.get("/api/ideas", (req, res) => {
    res.status(200).send(ideas);
})

app.listen(PORT, () => {
    console.log(`listening on http://localhost:${PORT}`);
    
})