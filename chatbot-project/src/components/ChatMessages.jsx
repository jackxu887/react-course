import { ChatMessage } from './ChatMessage';
import { useRef, useEffect } from 'react'
import './ChatMessages.css'

 
function useAutoScroll(dependancies){
    const chatMessageRef = useRef(null);
  
  
  useEffect(() => {
  const containerElem = chatMessageRef.current
  if(containerElem){
  containerElem.scrollTop = containerElem.scrollHeight
  }
  
  }, [dependancies])
  
  return chatMessageRef
  }
  

export function ChatMessages ({chatMessages}){
    const chatMessageRef = useAutoScroll([chatMessages])
  
  return (
      <div className="chat-messages-container" ref={chatMessageRef}>
     
      {chatMessages.length === 0 ?
      <div className= 'welcome'><ChatMessage message={"Welcome to chatbot project! Send a message using the textbpx below"} sender={'robot'}/> </div>:
      chatMessages.map((chatMessage) => 
  
      <ChatMessage
      message={chatMessage.message}
      sender={chatMessage.sender}
      time={chatMessage.time}
      key = {chatMessage.id}
      />)
      }
    
    </div>
    )
  }

  export default ChatMessages
 
 
  