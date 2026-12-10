import { useEffect } from "react";
import { apiFetch } from "../api/apiFetch";

export default function MessagesPage() {
  useEffect(() => {
    apiFetch("/messages");
  }, []);

  return <h1>Messages</h1>;
}