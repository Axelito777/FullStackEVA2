// CartItem.jsx - Item individual del carrito
import { updateQuantity, removeFromCart } from '../services/cartService';

function CartItem({ item, onUpdate }) {
  // Emojis por categoría
  const emojis = {
    'cascos': '🪖',
    'pedales': '🦶',
    'cadenas': '⛓️',
    'frenos': '🛑',
    'neumaticos': '🛞',
    'mazas': '⚙️',
    'cambios': '🔧'
  };

  const emoji = emojis[item.category] || '🔧';

  // Cambiar cantidad
const handleChangeQuantity = (change) => {
  updateQuantity(item.id, change);
  onUpdate(); // Actualizar el carrito
  window.location.reload(); // Recargar para actualizar contador
};

// Eliminar producto
const handleRemove = () => {
  if (confirm(`¿Eliminar ${item.name} del carrito?`)) {
    removeFromCart(item.id);
    onUpdate();
    window.location.reload(); // Recargar para actualizar contador
  }
};

  return (
    <div className="card mb-3">
      <div className="card-body">
        <div className="row align-items-center">
          {/* Imagen/Emoji */}
          <div className="col-md-2 text-center">
            {item.image ? (
              <img src={item.image} alt={item.name} style={{ maxWidth: '80px' }} />
            ) : (
              <span style={{ fontSize: '3rem' }}>{emoji}</span>
            )}
          </div>

          {/* Información del producto */}
          <div className="col-md-4">
            <h5>{item.name}</h5>
            <p className="text-muted mb-0">${item.price.toLocaleString()} c/u</p>
          </div>

          {/* Controles de cantidad */}
          <div className="col-md-3">
            <div className="d-flex align-items-center justify-content-center">
              <button 
                className="btn btn-sm btn-outline-danger"
                onClick={() => handleChangeQuantity(-1)}
              >
                -
              </button>
              <span className="mx-3 fw-bold">{item.quantity}</span>
              <button 
                className="btn btn-sm btn-outline-success"
                onClick={() => handleChangeQuantity(1)}
              >
                +
              </button>
            </div>
          </div>

          {/* Subtotal */}
          <div className="col-md-2 text-center">
            <p className="fw-bold text-success mb-0">
              ${(item.price * item.quantity).toLocaleString()}
            </p>
          </div>

          {/* Botón eliminar */}
          <div className="col-md-1 text-center">
            <button 
              className="btn btn-sm btn-danger"
              onClick={handleRemove}
            >
              🗑️
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartItem;