import { collection, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

export default function ChatList({ onSelectUser }) {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "users"), (snapshot) => {
      const list = [];
      snapshot.forEach((doc) => {
        if (doc.id !== user.uid) {
          list.push(doc.data());
        }
      });
      setUsers(list);
    });

    return unsub;
  }, [user.uid]);

  return (
    <div className="chat-list">
      <h3>Users</h3>
      {users.map((u) => (
        <div
          key={u.uid}
          className="chat-user"
          onClick={() => onSelectUser(u)}
        >
          {u.email}
        </div>
      ))}
    </div>
  );
}
