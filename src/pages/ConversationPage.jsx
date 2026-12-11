import { useState, useEffect } from "react";
import { apiFetch } from "../api/apiFetch";
import { useParams } from "react-router-dom";
import { ComposeMessage } from "../components/ComposeMessage";

export default function ConversationPage() {
    const [messageList, setMessageList] = useState([])
    const [error, setError] = useState(null)

    let params = useParams();

      useEffect(() => {
        async function load() {
          try {
          const response = await apiFetch(`/convo/${params.userId}`);
          if (response.status === 401) return; 
    
          if (!response.ok) {
            setError('Oops... Something went wrong on our end')
            return
          }
    
          const json = await response.json();
          setMessageList(json.data?.messages ?? []);
        } catch {
          setError('Oops... Something went wrong on our end')
        }
        }
    
        load()
      }, [params.userId]);
    
      if (error) {
        return <p>{error}</p>
      }
    
    
      return (
        <>{messageList.length > 0 ? 
            <ul>
              {messageList.map((message) => (
                <li key={message.id}>
                    <p>{`User ${message.senderId} said:`}</p>
                    <p>{message.content}</p>
                    <p>{new Date(message.createdAt).toLocaleString()}</p>
                </li>
            ))}
          </ul>
        : <p>No messages in this convo</p>
        }
        <ComposeMessage />
        </>
      )
}