import { useState } from "react"

export function ComposeMessage() {
    const [message, setMessage] = useState('')
    return (
        <form>
            <div>
                <label htmlFor="newMessage">New Message:</label>
        <input
          id="newMessage"
          name="newMessage"
          type="text"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
            </div>
        </form>
    )
}