// Auth.jsx - Página de login y registro
import { useState } from 'react';
import { login, register } from '../services/authService';
import { useNavigate } from 'react-router-dom';

function Auth() {
  // Estado para cambiar entre Login y Registro
  const [isLogin, setIsLogin] = useState(true);
  
  // Estados para los campos del formulario
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  
  const navigate = useNavigate();

  // Manejar el submit del formulario
  const handleSubmit = (e) => {
    e.preventDefault(); // Evitar que recargue la página
    
    if (isLogin) {
      // Login
      const result = login(email, password);
      if (result.success) {
        alert(`¡Bienvenido ${result.user.name}!`);
        navigate('/productos');
        window.location.reload(); // Recargar para actualizar navbar
      } else {
        setMessage(result.message);
      }
    } else {
      // Registro
      const result = register(name, email, password);
      if (result.success) {
        setMessage('Registro exitoso! Ahora puedes iniciar sesión');
        setIsLogin(true);
      } else {
        setMessage(result.message);
      }
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-body p-5">
              <h2 className="text-center mb-4">
                {isLogin ? 'Iniciar Sesión' : 'Registrarse'}
              </h2>

              {/* Mensaje de error/éxito */}
              {message && (
                <div className="alert alert-info">{message}</div>
              )}

              {/* Formulario */}
              <form onSubmit={handleSubmit}>
                {/* Campo nombre (solo en registro) */}
                {!isLogin && (
                  <div className="mb-3">
                    <label className="form-label">Nombre</label>
                    <input
                      type="text"
                      className="form-control"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                )}

                {/* Campo email */}
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                {/* Campo contraseña */}
                <div className="mb-3">
                  <label className="form-label">Contraseña</label>
                  <input
                    type="password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                {/* Botón submit */}
                <button type="submit" className="btn btn-success w-100">
                  {isLogin ? 'Iniciar Sesión' : 'Registrarse'}
                </button>
              </form>

              {/* Cambiar entre Login y Registro */}
              <div className="text-center mt-3">
                <button
                  className="btn btn-link"
                  onClick={() => setIsLogin(!isLogin)}
                >
                  {isLogin 
                    ? '¿No tienes cuenta? Regístrate' 
                    : '¿Ya tienes cuenta? Inicia sesión'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Auth;