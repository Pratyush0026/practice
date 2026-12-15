const EventEmitter = require("events")

class Chat extends EventEmitter{
    sendMssg(msg){
        console.log(`Message sent: ${msg}`);
        this.emit('messageReceived', msg)
    }
}

const chat = new Chat()
chat.on('messageReceived', (msg) =>{
    console.log(`new message: ${msg}`)
})

// trigger event
chat.sendMssg(" hello pratyush")
