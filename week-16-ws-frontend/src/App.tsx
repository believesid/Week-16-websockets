
import './App.css'
import { useEffect, useRef, useState } from 'react';

function App() {
 
  const [socket, setSocket] = useState();
  //@ts-ignore
  const inputRef = useRef();
  function sendMessage(){
    if(!socket){
      return;
    }
    
    //@ts-ignore
    const message = inputRef.current.value;
    //@ts-ignore
    socket.send(message);
  }
 
  useEffect(() => {
     //for sending http request we do: fetch("http://3000//link")
     // for websoctes we will do it like.

     const ws = new WebSocket("ws://localhost:8080");
     setSocket(ws)

     // event handler
     ws.onmessage = (ev) => {
      alert(ev.data);
     }
  }, []);
 
  return (
    <div className='position-center place-center justify-center'>
     <input ref={inputRef} type="text" placeholder='write here...' />
       <div>
        <button onClick={sendMessage} className='text-purple-400 cursor-pointer'>
          Submit
        </button>
       </div>
    </div>
     
  )
}

export default App
