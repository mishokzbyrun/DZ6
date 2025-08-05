import React from "react";
import UserCard from "./UserCard";

function App() {
  return (
    <div className="app">
      <h1>Список користувачів</h1>

      <UserCard
        name="Іван Петренко"
        age={25}
        email="ivan.petrenko@example.com"
        isOnline={true}
        avatarUrl="https://i.pravatar.cc/150?img=32"
      />

      <UserCard
        name="Марія Іваненко"
        age={30}
        email="maria.ivanenko@example.com"
        isOnline={false}
        avatarUrl="https://i.pravatar.cc/150?img=45"
      />
    </div>
  );
}

export default App;