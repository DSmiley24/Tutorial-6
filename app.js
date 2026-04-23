const express = require("express")

var cors = require('cors')

const app = express()
app.use(cors())
const router = express.Router()
const bodyParser = require('body-parser')
const Song = require("./models/song")

app.use(express.json());
const router = express.Router()

// gets all songs or something
router.get("/songs", function(req,res){
    try{
        const songs = await Song.find({})
        res.send(songs)
        console.log(songs)
    } catch(err){
        console.log(err)
    }
});

router.post("/songs", async(req,res) =>{
    try{
        const song = await new Song(req.body)
        await song.save()
        res.status(201).json(song)
        console.log(song)
    } catch(err) {
        res.status(400).send(err)
    }
})

router.put(":/id", async(req,res) =>{
    //first we need to find and update the song the front end wants us to update.
    // to do this we need to request the id of the song from request
    // and the find it in the database and update it
    try{
        const song = req.body
        await Song.updateOne({_id : req.params.id},song)
        console.log(song)
        res.sendStatus(204)
    } catch(err){
        res.status(400).send(err)
    }
})

app.use("/api", router)
app.listen(3000)