import {useState, useEffect} from 'react'
import axios from 'axios'

type message = {
    id: string,
    message: string
}

const LongPulling = () => {
    const [messages, setMessages] = useState<message[]>([])
    const [value, setValue] = useState<string>('')

    useEffect(() => { 
        subscribe() 
    }, [])

    const subscribe = async () => {
        try{
            const {data} = await axios.get('http://localhost:5000/get-messages')
            if(data === 'null') return subscribe()
            setMessages(prev => [data, ...prev])
            await subscribe()
        }catch(e) {
            setTimeout(() => {
                subscribe()
            }, 500)
        }
    }

    const sendMessage = async () => {
        await axios.post('http://localhost:5000/send-messages', {
            message: value,
            id: Date.now()
        })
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
                        {mes.message}
                    </div>
                )}
            </div>
        </div>
    )
}

export default LongPulling