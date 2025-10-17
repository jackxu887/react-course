import { useEffect, useState } from 'react'
import { ChatInput } from './components/ChatInput'
import ChatMessages from './components/ChatMessages'
import {Chatbot} from 'supersimpledev'
import './App.css'

function App () {

  const [chatMessages, setChatMessages] = useState(() => {
    try {
      const saved = localStorage.getItem('messages');
      return saved ? JSON.parse(saved) : [];
    } catch (err) {
      console.error("❌ Failed to parse messages:", err);
      return [];
    }
  });
// const [chatMessages, setChatMessages] = array
//  const chatMessages = array[0]
//  const setChatMessages = array[1]

useEffect(() => {
  Chatbot.addResponses({
    'goodbye': 'Goodbye. Have a good day!',
    'give me a unique id': function() {
      return `Sure! Here is a unique ID: ${crypto.randomUUID()}`
    }
  })
}, [])

useEffect (() => {
  localStorage.setItem('messages', JSON.stringify(chatMessages))
 },[chatMessages])

 return(
  <div className='app-container'>
  
  <ChatMessages 
  chatMessages={chatMessages}
  />

  <ChatInput 
  chatMessages={chatMessages}
  setChatMessages={setChatMessages}

  />
 </div>
) 
    
}

export default App
