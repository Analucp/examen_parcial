import React, { useState } from "react";
import "../App.css";

export default function LoginForm({ onLogin }) {
  const [codigo, setCodigo] = useState("");
  const [usuario, setUsuario] = useState("");
  const [pswd, setPswd] = useState("");

  const isFormValid = codigo && usuario && pswd;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      onLogin({ codigo, usuario, pswd });
    }
  };

  return (
    <div className="login-container">
      <h2>Inicio de Sesión</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Código de cliente"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
        />
        <input
          type="text"
          placeholder="Usuario"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={pswd}
          onChange={(e) => setPswd(e.target.value)}
        />
        <button type="submit" disabled={!isFormValid}>
          Iniciar sesión
        </button>
      </form>
    </div>
  );
}
