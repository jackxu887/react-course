
import { useState } from 'react'
import {Chatbot } from 'supersimpledev'
import './ChatInput.css'
import dayjs from 'dayjs'


export function ChatInput({chatMessages, setChatMessages}) {
    const [inputText, setInputText] = useState('')
    const [isLoading, setIsLoading] = useState(false)
 
    function saveInputText(event){
        setInputText(event.target.value)
  
    }
    async function sendMessage() {
      if(inputText.trim()==='' || isLoading) {console.log('not allowed');  return};
      setIsLoading(true)
      
     setInputText('')
  
      const newChatMessages = [...chatMessages, 
      {message:inputText, sender :'user', time:dayjs().valueOf(), id:crypto.randomUUID()}]
  
      
  
       
      
  
      setChatMessages(newChatMessages)
      const loadingMessage = [ ...newChatMessages, 
      {message: <img src="loading-spinner.gif" className="loading-img"/>, sender :'robot',time: dayjs().valueOf(), id: 'isloading'}]
      setChatMessages(loadingMessage)
  
  
     
      
  
      const response = await Chatbot.getResponseAsync(inputText)
      
      setChatMessages([...newChatMessages, {message:response, sender :'robot', 
      time:dayjs().valueOf(), id:crypto.randomUUID()}])
      setIsLoading(false) 
  
     
    }
  
    function handleKeydown(e){
      console.log(e.key);
      
      if(e.key==="Enter"){sendMessage()}
      if(e.key==="Escape"){setInputText('')}
    }
    function clearMessages(){
        setChatMessages([])
        
    }

    return (
      <div className='chat-input-container'>
        <input 
          className = 'chat-input'
          placeholder ="Send a message to Chatbot"
          size ="30"
          onChange ={saveInputText}
          value ={inputText}
          onKeyDown={handleKeydown}
        />
        <button onClick={sendMessage} className="send-button">send</button>
        <button onClick={clearMessages} className="send-button">clear</button>
      </div>
    )
  }


