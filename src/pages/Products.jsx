// Products.jsx - Página de productos
import { useState, useEffect } from 'react';
import { getProducts, getProductsByCategory } from '../services/productService';
import ProductCard from '../components/ProductCard';

function Products() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showCategories, setShowCategories] = useState(false);

  // Cargar productos al iniciar
  useEffect(() => {
    const allProducts = getProducts();
    setProducts(allProducts);
  }, []);

  // Filtrar por categoría
  const handleFilterCategory = (category) => {
    setSelectedCategory(category);
    const filtered = getProductsByCategory(category);
    setProducts(filtered);
    setShowCategories(false);
  };

  // Nombres de categorías
  const categories = [
    { id: 'all', name: 'Todas las Categorías' },
    { id: 'cascos', name: 'Cascos' },
    { id: 'pedales', name: 'Pedales' },
    { id: 'cadenas', name: 'Cadenas' },
    { id: 'frenos', name: 'Frenos' },
    { id: 'neumaticos', name: 'Neumáticos' },
    { id: 'mazas', name: 'Mazas/Bujes' },
    { id: 'cambios', name: 'Cambios/Desviadores' },
    { id: 'bielas', name: 'Bielas/Platos' },
    { id: 'manillares', name: 'Manillares' },
    { id: 'suspensiones', name: 'Suspensiones' },
    { id: 'horquillas', name: 'Horquillas' }
  ];

  const currentCategoryName = categories.find(c => c.id === selectedCategory)?.name || 'Todas';

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Nuestros Productos</h1>

      {/* Filtro de categorías */}
      <div className="mb-4">
        <div className="dropdown">
          <button
            className="btn btn-outline-success dropdown-toggle"
            onClick={() => setShowCategories(!showCategories)}
          >
            {currentCategoryName}
          </button>
          
          {showCategories && (
            <div className="dropdown-menu show">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  className="dropdown-item"
                  onClick={() => handleFilterCategory(cat.id)}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Contador de productos */}
      <div className="alert alert-info">
        Mostrando {products.length} producto{products.length !== 1 ? 's' : ''} en {currentCategoryName}
      </div>

      {/* Grid de productos */}
      {products.length === 0 ? (
        <div className="text-center py-5">
          <p className="lead">No hay productos en esta categoría</p>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
          {products.map(product => (
            <div key={product.id} className="col">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;