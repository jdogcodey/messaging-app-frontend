import { useState } from "react"

export function ComposeMessage({ onSubmitHandler }) {
    const [message, setMessage] = useState('')
    const [error, setError] = useState()

    async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    try {
    const noMessage = !message || message.trim().length === 0;
    console.log(noMessage)
    if (noMessage) {
        setError("Can't send empty message") 
        return
    }
    onSubmitHandler?.({ message });
    } catch (err) {
        setError(err)
    }
  }

    return (
        <form onSubmit={handleSubmit}>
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
            {error && <p>{error}</p>}
            <button type='submit'>Send Message</button>
        </form>
    )
}