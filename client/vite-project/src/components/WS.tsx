import {useState, useEffect, useRef} from 'react'
import axios from 'axios'

type message = {
    username?: string,
    id: number,
    message?: string,
    event: string
}

const WS = () => {
    const [messages, setMessages] = useState<message[]>([])
    const [value, setValue] = useState<string>('')
    const socket = useRef<WebSocket>(null!)
    const [connected, setConnected] = useState(false)
    const [userName, setUserName] = useState<string>('')

    function connect() {
        socket.current = new WebSocket('ws://localhost:5000')

        socket.current.onopen = () => {
            setConnected(true)
            const message: message = {
                event: 'connection',
                username: userName,
                id: Date.now()
            }
            socket.current.send(JSON.stringify(message))
        }
        socket.current.onmessage = (event) => {
            const message = JSON.parse(event.data)
            setMessages(prev => [...prev, message])
        }
        socket.current.onclose = () => {
            
        }
        socket.current.onerror = () => {
            console.log('web socket error')
        }
    }

    const sendMessage = async () => {
        const message = {
            id: Date.now(),
            message: value,
            event: "message"
        }
        socket.current.send(JSON.stringify(message))
        setValue('')
    }

    if(!connected) {
        return (
            <div className="flex flex-col justify-center items-center">
            <div className="flex gap-2 items-center">
                <input value={userName} key={'loginInput'}
                onChange={e => setUserName(e.target.value)} 
                className="border rounded-lg" 
                type="text" placeholder='enter your name'/>

                <button onClick={() => connect()}>Login</button>
            </div>
        </div>
        )
    }

    return (
        <div className="flex flex-col justify-center items-center">
            <div className="flex gap-2 items-center">
                <input className="border rounded-lg" type="text" 
                onChange={e => setValue(e.target.value)}/>
                <button onClick={sendMessage}>Send</button>
            </div>
            <div className="flex flex-col gap-2">
                {messages.map(mes => 
                    <div className='border p-1 rounded' key={mes.id}>
                        {mes.event === 'connection'
                        ? <div>user {mes.username} connected</div>
                        : <div>{mes.message}</div>
                        }
                    </div>
                )}
            </div>
        </div>
    )
}

export default WS