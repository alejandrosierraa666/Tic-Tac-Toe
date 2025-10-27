const socket = io()
const boxes = document.getElementById('boxes')
const boxesArray = document.querySelectorAll('.box')
let toStringBoxes = []

let estado = true

const playGame = (event) =>{
        event.target.textContent = "X"
        event.target.classList.add("X")
        event.target.classList.add("letter")
        estado = false
}

const checkViability = (event) =>{
    let bool = true
    if(event.target.textContent !== ""){
        bool = false
    }
    return bool
}

const resetGame = () =>{
    window.location.reload()
}

socket.on("results", (data)=>{
    boxesArray.forEach(box =>{
        if(box.id === data){
            box.classList.remove('X')
            box.classList.add('O')
            box.classList.add('letter')
            box.textContent = 'O'
        }
    })
})

socket.on('await', ()=>{
    estado = false
})

socket.on('play', ()=>{
    estado = true
})

socket.on('finished', (id)=>{
    if(id == socket.id)
        alert("Has ganado!")
    else
        alert("Has perdido!")

    resetGame()
})

socket.on('disconnect', ()=>{
    boxes.innerHTML = "<p class='txt'>La sala ya esta llena</p>"
})

boxes.addEventListener("click", (event)=>{
    if(event.target.tagName === "DIV" && checkViability(event) && estado){
        playGame(event)
        toStringBoxes = Array.from(boxesArray).map(b => b.textContent)
        socket.emit("ready", event.target.id, toStringBoxes)
    }
})

