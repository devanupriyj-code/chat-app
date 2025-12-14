import { useState } from "react";
import ChatList from "../components/ChatList";
import ChatWindow from "../components/ChatWindow";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

export default function Chat() {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div className="chat-container">
      {/* LEFT SIDEBAR */}
      <aside className="sidebar">
        <ChatList onSelectUser={setSelectedUser} />
      </aside>

      {/* RIGHT CHAT AREA */}
      <main className="chat-area">
        <div className="chat-header">
          <div className="chat-user-info">
            {selectedUser ? selectedUser.email : "Select a chat"}
          </div>
          <button className="logout" onClick={() => signOut(auth)}>
            Logout
          </button>
        </div>

        {selectedUser ? (
          <ChatWindow selectedUser={selectedUser} />
        ) : (
          <div className="empty-chat">
            Select a user from the left to start chatting
          </div>
        )}
      </main>
    </div>
  );
}
