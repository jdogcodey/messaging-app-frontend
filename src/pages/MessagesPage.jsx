import { useEffect, useState } from "react";
import { apiFetch } from "../api/apiFetch";

export default function MessagesPage() {
    const [messageList, setMessageList] = useState([])
    const [error, setError] = useState(null)
  useEffect(() => {
    async function load() {
      try {
      const response = await apiFetch("/my-messages");
      if (response.status === 401) return; 

      if (!response.ok) {
        setError('Oops... Something went wrong on our end')
        return
      }

      const json = await response.json();
      setMessageList(json.data?.conversations ?? []);
    } catch {
      setError('Oops... Something went wrong on our end')
    }
    }

    load()
  }, []);

  if (error) {
    console.log(error)
    return <p>{error}</p>
  }


  return (
    <>{messageList.length > 0 ? 
        <ul>
          {messageList.map((convo) => (
            <li key={convo.messageId}>
                <p>{`User ${convo.otherUserId}`}</p>
                <p>{convo.content}</p>
                <p>{new Date(convo.createdAt).toLocaleString()}</p>
            </li>
        ))}
      </ul>
    : <p>You have no messages</p>
    }
    </>
  )
}