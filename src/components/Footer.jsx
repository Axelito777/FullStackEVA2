// components/Footer.jsx
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer 
      className="text-white py-5 mt-5"
      style={{ 
        backgroundColor: 'rgba(31, 41, 55, 0.9)',
        backdropFilter: 'blur(10px)'
      }}
    >
      <div className="container">
        <div className="row g-4">
          
          {/* Información de Contacto */}
          <div className="col-md-4">
            <h3 className="fs-4 fw-bold mb-3" style={{ color: '#ff7f50' }}>
              MTB Components
            </h3>
            <p className="text-white-50 mb-2">📍 Santiago, Chile</p>
            <p className="text-white-50 mb-2">📞 +56 9 1234 5678</p>
            <p className="text-white-50">✉️ info@mtbcomponents.cl</p>
          </div>

          {/* Enlaces Rápidos */}
          <div className="col-md-4">
            <h4 className="fs-5 fw-semibold mb-3" style={{ color: '#32CD32' }}>
              Enlaces Rápidos
            </h4>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link 
                  to="/productos" 
                  className="text-white-50 text-decoration-none"
                  style={{ transition: 'color 0.3s' }}
                  onMouseEnter={(e) => e.target.style.color = '#ff7f50'}
                  onMouseLeave={(e) => e.target.style.color = ''}
                >
                  Productos
                </Link>
              </li>
              <li className="mb-2">
                <Link 
                  to="/ofertas" 
                  className="text-white-50 text-decoration-none"
                  style={{ transition: 'color 0.3s' }}
                  onMouseEnter={(e) => e.target.style.color = '#ff7f50'}
                  onMouseLeave={(e) => e.target.style.color = ''}
                >
                  Contacto
                </Link>
              </li>
              <li className="mb-2">
                <a 
                  href="#" 
                  className="text-white-50 text-decoration-none"
                  style={{ transition: 'color 0.3s' }}
                  onMouseEnter={(e) => e.target.style.color = '#ff7f50'}
                  onMouseLeave={(e) => e.target.style.color = ''}
                >
                  Garantías
                </a>
              </li>
              <li className="mb-2">
                <a 
                  href="#" 
                  className="text-white-50 text-decoration-none"
                  style={{ transition: 'color 0.3s' }}
                  onMouseEnter={(e) => e.target.style.color = '#ff7f50'}
                  onMouseLeave={(e) => e.target.style.color = ''}
                >
                  Envíos
                </a>
              </li>
            </ul>
          </div>

          {/* Redes Sociales */}
          <div className="col-md-4">
            <h4 className="fs-5 fw-semibold mb-3" style={{ color: '#32CD32' }}>
              Síguenos
            </h4>
            <div className="d-flex gap-3">
              <a 
                href="#" 
                className="d-flex align-items-center justify-content-center rounded-circle"
                style={{ 
                  width: '50px', 
                  height: '50px', 
                  backgroundColor: '#ff7f50',
                  transition: 'transform 0.3s, background-color 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'scale(1.1)';
                  e.target.style.backgroundColor = '#ff6347';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'scale(1)';
                  e.target.style.backgroundColor = '#ff7f50';
                }}
                title="Instagram"
              >
                <span style={{ fontSize: '24px' }}>📷</span>
              </a>
              <a 
                href="#" 
                className="d-flex align-items-center justify-content-center rounded-circle"
                style={{ 
                  width: '50px', 
                  height: '50px', 
                  backgroundColor: '#1877f2',
                  transition: 'transform 0.3s, background-color 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'scale(1.1)';
                  e.target.style.backgroundColor = '#165ec9';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'scale(1)';
                  e.target.style.backgroundColor = '#1877f2';
                }}
                title="Facebook"
              >
                <span style={{ fontSize: '24px' }}>📘</span>
              </a>
              <a 
                href="#" 
                className="d-flex align-items-center justify-content-center rounded-circle"
                style={{ 
                  width: '50px', 
                  height: '50px', 
                  backgroundColor: '#1DA1F2',
                  transition: 'transform 0.3s, background-color 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'scale(1.1)';
                  e.target.style.backgroundColor = '#1a91da';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'scale(1)';
                  e.target.style.backgroundColor = '#1DA1F2';
                }}
                title="Twitter"
              >
                <span style={{ fontSize: '24px' }}>🐦</span>
              </a>
            </div>
          </div>

        </div>
        
        <div className="border-top mt-4 pt-4 text-center" style={{ borderColor: '#4b5563 !important' }}>
          <p className="text-white-50 mb-0">
            &copy; 2024 MTB Components. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;