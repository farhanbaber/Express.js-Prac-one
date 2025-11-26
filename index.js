const express = require("express")
const { log } = require("node:console")
const app = express()
const port = 3002
app.get("/" , (req,res) => {
    res.send("Helow World ! I started a new Backend Projects")
})
app.listen (port , () => {
    console.log(`SHow a Error 404 ${port}`);
    

})

