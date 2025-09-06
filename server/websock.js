const ws = require('ws')

const wss = new ws.Server({
    port: 5000,
}, () => console.log('Server started on: ws://localhost:5000'))

wss.on('connection', function(ws) {
    ws.on('message', function(message) {
        message = JSON.parse(message)

        switch(message.event) {
            case 'message':
                broadcastMessage(message)
            break
            case 'connection':
                broadcastMessage(message)
            break
        }
    })
})

function broadcastMessage(message) {
    wss.clients.forEach(u => {
        u.send(JSON.stringify(message))
    })
}