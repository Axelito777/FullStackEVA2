// ProductCard.jsx - Tarjeta de producto
import { addToCart } from '../services/cartService';
import { getCurrentUser } from '../services/authService';

function ProductCard({ product }) {
  // Emojis por categoría
  const emojis = {
    'cascos': '🪖',
    'pedales': '🦶',
    'cadenas': '⛓️',
    'frenos': '🛑',
    'neumaticos': '🛞',
    'mazas': '⚙️',
    'cambios': '🔧',
    'bielas': '⚙️',
    'manillares': '🚴',
    'suspensiones': '🔩',
    'horquillas': '🔱'
  };

  const emoji = emojis[product.category] || '🔧';

  // Agregar al carrito
  const handleAddToCart = () => {
    const user = getCurrentUser();
    
    if (!user) {
      alert('Debes iniciar sesión para agregar productos');
      window.location.href = '/login';
      return;
    }

    addToCart(product);
    alert(`${product.name} agregado al carrito!`);
    
    // Recargar para actualizar el contador
    window.location.reload();
  };

  return (
    <div className="card h-100 shadow-sm">
      {/* Imagen o emoji */}
      <div className="card-img-top bg-light d-flex align-items-center justify-content-center" style={{ height: '200px' }}>
        {product.image ? (
          <img src={product.image} alt={product.name} className="img-fluid" style={{ maxHeight: '100%', objectFit: 'cover' }} />
        ) : (
          <span style={{ fontSize: '4rem' }}>{emoji}</span>
        )}
      </div>

      {/* Información del producto */}
      <div className="card-body">
        <h5 className="card-title">{product.name}</h5>
        
        {/* Estrellas */}
        <div className="mb-2">
          <span className="text-warning">⭐⭐⭐⭐⭐</span>
          <small className="text-muted ms-2">(4.8)</small>
        </div>

        {/* Precio */}
        <p className="card-text">
          <strong className="text-success fs-5">
            ${product.price.toLocaleString()}
          </strong>
        </p>

        {/* Botón agregar al carrito */}
        <button 
          className="btn btn-success w-100"
          onClick={handleAddToCart}
        >
          Agregar al Carrito
        </button>
      </div>
    </div>
  );
}

export default ProductCard;