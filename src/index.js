const express = require("express")
const http = require("http")
const { Server } = require("socket.io")
const app = express()
const server = http.createServer(app)
const io = new Server(server)
const PORT = process.env.PORT ?? 3000
let users = []
let jugadas = []

app.use(express.static("public"))

const checkGame = (boxesArray, id) =>{
    console.log(boxesArray)
    if(boxesArray[0] != "" && boxesArray[0] == boxesArray[1] && boxesArray[1] == boxesArray[2]){
        io.emit('finished', id)
    }else if(boxesArray[0] != "" && boxesArray[0] == boxesArray[4] && boxesArray[4] == boxesArray[8]){
        io.emit('finished', id)
    }else if(boxesArray[0] != "" && boxesArray[0] == boxesArray[3] && boxesArray[3] == boxesArray[6]){
        io.emit('finished', id)
    }else if(boxesArray[1] != "" && boxesArray[1] == boxesArray[4] && boxesArray[4] == boxesArray[7]){
        io.emit('finished', id)
    }else if(boxesArray[2] != "" && boxesArray[2] == boxesArray[5] && boxesArray[5] == boxesArray[8]){
        io.emit('finished', id)
    }else if(boxesArray[2] != "" && boxesArray[2] == boxesArray[4] && boxesArray[4] == boxesArray[6]){
        io.emit('finished', id)
    }else if(boxesArray[3] != "" && boxesArray[3] == boxesArray[4] && boxesArray[4] == boxesArray[5]){
        io.emit('finished', id)
    }else if(boxesArray[6] != "" && boxesArray[6] == boxesArray[7] && boxesArray[7] == boxesArray[8]){
        io.emit('finished', id)
    }
}

io.on("connection", (socket)=>{
    if (users.length < 2) {
        users.push({ id: socket.id, opcion: "", estado: false })
    } else {
        socket.disconnect()
    }

    if(users.length == 2 && jugadas.length == 0){
            let player = users[0]
            let rival = users[1]

            io.to(player.id).emit('play')
            io.to(rival.id).emit('await')
    }

    socket.on('ready', (idBox, boxesArray)=>{
        checkGame(boxesArray, socket.id)
        let player = users.find(u => u.id == socket.id)
        let rival = users.find(u => u.id != socket.id)

        io.to(rival.id).emit('results', idBox)
        io.to(rival.id).emit('play')
        io.to(player.id).emit('await')

        jugadas.push(player.id)
    })


    socket.on("disconnect", ()=>{
        users = users.filter(u => u.id !== socket.id)
        jugadas = []
    })
})




server.listen(PORT)