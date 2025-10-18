// Navbar.jsx - Versión corregida con botón de login
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getCurrentUser, logout } from '../services/authService';
import { getCartCount } from '../services/cartService';

function Navbar() {
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
    
    const count = getCartCount();
    setCartCount(count);
  }, []);

  const handleLogout = () => {
    logout();
    setUser(null);
    window.location.href = '/';
  };

  return (
    <nav 
      className="navbar navbar-expand-lg sticky-top shadow-lg" 
      style={{ 
        backgroundColor: 'rgba(255, 127, 80, 0.9)',
        backdropFilter: 'blur(10px)'
      }}
    >
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold text-white fs-4" to="/">
          MTB Components
        </Link>

        <button 
          className="navbar-toggler border-white" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          {/* Menú principal centrado */}
          <ul className="navbar-nav mx-auto">
            <li className="nav-item mx-3">
              <Link 
                className="nav-link text-white fw-semibold fs-5 px-4 py-2 rounded-3" 
                to="/"
                style={{ transition: 'all 0.3s' }}
                onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.1)'}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
              >
                Inicio
              </Link>
            </li>

            <li className="nav-item mx-3">
              <Link 
                className="nav-link text-white fw-semibold fs-5 px-4 py-2 rounded-3" 
                to="/productos"
                style={{ transition: 'all 0.3s' }}
                onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.1)'}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
              >
                Productos
              </Link>
            </li>

            <li className="nav-item mx-3">
              <Link 
                className="nav-link text-white fw-semibold fs-5 px-4 py-2 rounded-3" 
                to="/ofertas"
                style={{ transition: 'all 0.3s' }}
                onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.1)'}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
              >
                Contacto
              </Link>
            </li>
          </ul>

          {/* Sección derecha con usuario/login */}
          <ul className="navbar-nav ms-auto">
            {user ? (
              <>
                {/* Carrito (solo si está logueado) */}
                <li className="nav-item mx-2">
                  <Link 
                    className="nav-link text-white fw-semibold fs-5 px-3 py-2 rounded-3" 
                    to="/carrito"
                    style={{ transition: 'all 0.3s' }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.1)'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                  >
                    🛒 Carrito 
                    {cartCount > 0 && (
                      <span className="badge bg-danger ms-1">{cartCount}</span>
                    )}
                  </Link>
                </li>

                {/* Admin (solo si es admin) */}
                {user.isAdmin && (
                  <li className="nav-item mx-2">
                    <Link 
                      className="nav-link text-white fw-semibold fs-5 px-3 py-2 rounded-3" 
                      to="/admin"
                      style={{ transition: 'all 0.3s' }}
                      onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.1)'}
                      onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                    >
                      Admin
                    </Link>
                  </li>
                )}

                {/* Nombre del usuario */}
                <li className="nav-item mx-2">
                  <span className="nav-link text-white fw-semibold fs-6 px-3 py-2">
                    Hola, {user.name}
                  </span>
                </li>

                {/* Botón Salir */}
                <li className="nav-item">
                  <button 
                    className="btn btn-sm fw-semibold px-3 py-2" 
                    onClick={handleLogout}
                    style={{ 
                      backgroundColor: '#ff5757',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      transition: 'all 0.3s'
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = '#ff3333'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = '#ff5757'}
                  >
                    Salir
                  </button>
                </li>
              </>
            ) : (
              /* Botón de Iniciar Sesión - cuando NO hay usuario */
              <li className="nav-item">
                <Link 
                  className="btn btn-sm fw-semibold px-4 py-2" 
                  to="/login"
                  style={{ 
                    backgroundColor: '#ff5757',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#ff3333'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = '#ff5757'}
                >
                  Iniciar Sesión
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;