import RobotProfileImage from '../assets/robot.png'
import UserProfileImage from '../assets/profile-1.jpg'
import './ChatMessage.css'
import dayjs from 'dayjs'


export function ChatMessage ( {message, sender, time}){
    // const message = props.message
    // const sender = props.sender
  console.log(UserProfileImage);
  console.log(time);
    return  (
            <div className={
              sender==='user'
              ?'chat-message-user'
              :'chat-message-robot' 
            }> 
                {sender === 'robot' && (
                  <img src ={RobotProfileImage} 
                  className="chat-message-profile" />
                  ) }
                <div className="chat-message-text">
                   {message}
                   {time&&
                   (<div className="chat-message-time">
                    {dayjs(time).format('h:mma')}
                   </div>)
                   }

                </div>
                {sender === 'user' && (
                  <img src ={UserProfileImage} 
                  className="chat-message-profile" 
                  />
                  ) }
                
            </div>
    )
  }