// Cart.jsx - Página del carrito
import { useState, useEffect } from 'react';
import { getCart, getCartTotal, clearCart } from '../services/cartService';
import { getCurrentUser } from '../services/authService';
import CartItem from '../components/CartItem';
import { useNavigate } from 'react-router-dom';

function Cart() {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const navigate = useNavigate();

  // Cargar carrito
  const loadCart = () => {
    const currentCart = getCart();
    const currentTotal = getCartTotal();
    setCart(currentCart);
    setTotal(currentTotal);
  };

  useEffect(() => {
    const user = getCurrentUser();
    if (!user) {
      alert('Debes iniciar sesión para ver el carrito');
      navigate('/login');
      return;
    }
    loadCart();
  }, []);

 // Proceder al checkout
const handleCheckout = () => {
  if (cart.length === 0) {
    alert('Tu carrito está vacío');
    return;
  }
  
  // Por ahora simular compra exitosa
  if (confirm('¿Confirmar compra por $' + total.toLocaleString() + '?')) {
    clearCart(); // Vaciar carrito
    alert('¡Compra realizada con éxito! 🎉');
    navigate('/'); // Ir a inicio
    window.location.reload(); // Actualizar contador
  }
};

  return (
    <div className="container mt-4">
      <h1 className="mb-4">🛒 Mi Carrito</h1>

      {cart.length === 0 ? (
        <div className="text-center py-5">
          <h3 className="text-muted">Tu carrito está vacío</h3>
          <button 
            className="btn btn-success mt-3"
            onClick={() => navigate('/productos')}
          >
            Ir a Productos
          </button>
        </div>
      ) : (
        <>
          {/* Lista de productos */}
          <div className="mb-4">
            {cart.map(item => (
              <CartItem 
                key={item.id} 
                item={item} 
                onUpdate={loadCart}
              />
            ))}
          </div>

          {/* Resumen */}
          <div className="card bg-light">
            <div className="card-body">
              <div className="row">
                <div className="col-md-8">
                  <h4>Total:</h4>
                </div>
                <div className="col-md-4 text-end">
                  <h3 className="text-success">
                    ${total.toLocaleString()}
                  </h3>
                </div>
              </div>
              <hr />
              <div className="d-flex justify-content-between">
                <button 
                className="btn btn-outline-danger"
                onClick={() => {
                    if (confirm('¿Vaciar todo el carrito?')) {
                    clearCart();
                    window.location.reload(); // Recargar para actualizar todo
                    }
                }}
                >
                Vaciar Carrito
                </button>
                <button 
                  className="btn btn-success btn-lg"
                  onClick={handleCheckout}
                >
                  Proceder al Pago
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;