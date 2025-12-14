import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  onSnapshot,
  serverTimestamp,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

export default function ChatWindow({ selectedUser }) {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);

  if (!selectedUser) return null;

  const chatId =
    user.uid > selectedUser.uid
      ? user.uid + selectedUser.uid
      : selectedUser.uid + user.uid;

  useEffect(() => {
  const q = query(
    collection(db, "messages", chatId, "chat"),
    orderBy("timestamp", "asc")
  );

  const unsub = onSnapshot(q, async (snapshot) => {
    const list = [];

    snapshot.forEach(async (docSnap) => {
      const data = docSnap.data();
      list.push({ id: docSnap.id, ...data });

      // Mark as read ONLY if:
      // - Message is NOT sent by current user
      // - Message is not already read
      if (data.senderId !== user.uid && !data.isRead) {
        await updateDoc(
          doc(db, "messages", chatId, "chat", docSnap.id),
          { isRead: true }
              );
                   }
                       });

                    setMessages(list);
                    });

                       return unsub;
                    }, [chatId, user.uid]);


  const sendMessage = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    setSending(true);

    await addDoc(collection(db, "messages", chatId, "chat"), {
      text,
      senderId: user.uid,
      timestamp: serverTimestamp(),
      isRead: false,
    });

    setText("");
    setSending(false);
  };

  const formatTime = (ts) => {
    if (!ts) return "";
    return new Date(ts.seconds * 1000).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="chat-window">
      <div className="messages">
        {messages.map((m, i) => (
          <div
            key={i}
            className={m.senderId === user.uid ? "message own" : "message"}
          >
            <p>{m.text}</p>
            <span className="time">
                    {formatTime(m.timestamp)}
                  {m.senderId === user.uid && (
                     <span style={{ marginLeft: "6px" }}>
                      {m.isRead ? "✓✓" : "✓"}
                       </span>
                        )}
                        </span>

          </div>
        ))}
      </div>

      <form onSubmit={sendMessage} className="message-input">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
        />
        <button disabled={sending}>
          {sending ? "Sending..." : "Send"}
        </button>
      </form>
    </div>
  );
}
