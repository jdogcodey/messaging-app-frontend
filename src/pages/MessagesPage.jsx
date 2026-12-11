import { useEffect, useState } from "react";
import { apiFetch } from "../api/apiFetch";

export default function MessagesPage() {
    const [messageList, setMessageList] = useState([])
  useEffect(() => {
    async function load() {
      const response = await apiFetch("/my-messages");
      if (!response.ok) return;

      const json = await response.json();
      setMessageList(json.data?.conversations ?? []);
    }

    load()
  }, []);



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