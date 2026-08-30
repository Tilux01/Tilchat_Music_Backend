const express = require("express")
const app = express()
require("dotenv").config()
const cors = require("cors")
const YTMusic = require("ytmusic-api")
app.use(cors())
app.use(express.json())
const ytmusic = new YTMusic()

const initYt = () =>{
    ytmusic.initialize()
    .then((result)=>{
    })
    .catch((error)=>{
        console.log(error);
    })
}
initYt()

app.listen(3590, ()=>{
    console.log("server running at port");
})

app.post("/getSong",(req, res)=>{
    console.log("here");
    
    const search = req.body.song
    ytmusic.search(search)
    .then((allResiult)=>{
        console.log(allResiult);
        
        res.status(201).json({message: allResiult}) 
    })
    .catch((error)=>{
        res.status(501).json({message: error}) 
        console.log(error);
    })
})