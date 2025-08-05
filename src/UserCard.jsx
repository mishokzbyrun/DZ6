import React from "react";
import "./App.css"; 

export default function UserCard({ name, age, email, isOnline, avatarUrl }) {
  return (
    <div className="user-card">
      <img className="avatar" src={avatarUrl} alt={`${name} avatar`} />
      <div className="user-info">
        <h2>{name}</h2>
        <p>Вік: {age}</p>
        <p>
          Email:{" "}
          <a href={`mailto:${email}`} className="email-link">
            {email}
          </a>
        </p>
        <p>
          Статус:{" "}
          <span className={isOnline ? "status-online" : "status-offline"}>
            {isOnline ? "Онлайн" : "Офлайн"}
          </span>
        </p>
      </div>
    </div>
  );
}
