import logo from './images.png'; 
import './App.css';

function App() {
  return (
    <div className="fintrust-app">
      <header className="fintrust-header">
        <img src={logo} className="fintrust-logo" alt="FinTrust Logo" />
        <h1 className="fintrust-title">Bienvenido a FinTrust</h1>
        <p className="fintrust-subtitle">
          Tu banca digital segura y confiable
        </p>
        
        <div className="fintrust-login-container">
          <form className="fintrust-login-form">
            <div className="form-group">
              <label htmlFor="clientCode">Código de Cliente</label>
              <input 
                type="text" 
                id="clientCode" 
                placeholder="Ingresa tu código"
                className="fintrust-input"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="username">Usuario</label>
              <input 
                type="text" 
                id="username" 
                placeholder="Ingresa tu usuario"
                className="fintrust-input"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="password">Contraseña</label>
              <input 
                type="password" 
                id="password" 
                placeholder="Ingresa tu contraseña"
                className="fintrust-input"
              />
            </div>
            
            <button type="submit" className="fintrust-login-button">
              Iniciar Sesión
            </button>
          </form>
        </div>
        </header>
    </div>  
  );
}

export default App;