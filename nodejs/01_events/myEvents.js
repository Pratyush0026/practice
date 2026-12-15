const EventEmitter = require("events");

const eventEmitter = new EventEmitter()

eventEmitter.on('greet', (username)=>{
    console.log(`welcome ${username} to events in node js `)
})


eventEmitter.once('pushnotify', ()=>{
    console.log("this event will run only once")
})






//emit the event
// eventEmitter.emit('greet', 'pratyush')
// eventEmitter.emit('greet', 'pratyush')

// eventEmitter.emit('pushnotify')



const myListener = ()=> console.log("i am a test listener")
eventEmitter.on("test", myListener)
eventEmitter.emit("test")
eventEmitter.removeListener("test", myListener)
eventEmitter.emit("test")


console.log(eventEmitter.listeners('test'))
console.log(eventEmitter.listeners('greet'))

