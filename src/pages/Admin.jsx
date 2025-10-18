// Admin.jsx - Panel de administración
import { useState, useEffect } from 'react';
import { getCurrentUser, isAdmin } from '../services/authService';
import { getProducts, addProduct, updateProduct, deleteProduct } from '../services/productService';
import { useNavigate } from 'react-router-dom';

function Admin() {
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const navigate = useNavigate();

  // Datos del formulario
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'cascos',
    image: ''
  });

  // Verificar si es admin al cargar
  useEffect(() => {
    if (!isAdmin()) {
      alert('No tienes permisos de administrador');
      navigate('/');
      return;
    }
    loadProducts();
  }, []);

  // Cargar productos
  const loadProducts = () => {
    const allProducts = getProducts();
    setProducts(allProducts);
  };

  // Manejar cambios en el formulario
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Manejar imagen
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Convertir a base64
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          image: reader.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  // Agregar o actualizar producto
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validar precio
    const price = parseInt(formData.price);
    if (isNaN(price) || price <= 0) {
      alert('El precio debe ser un número válido');
      return;
    }

    if (editingProduct) {
      // Actualizar producto existente
      updateProduct(editingProduct.id, {
        name: formData.name,
        price: price,
        category: formData.category,
        image: formData.image
      });
      alert('Producto actualizado correctamente');
      setEditingProduct(null);
    } else {
      // Agregar nuevo producto
      addProduct({
        name: formData.name,
        price: price,
        category: formData.category,
        image: formData.image
      });
      alert('Producto agregado correctamente');
    }

    // Limpiar formulario
    setFormData({
      name: '',
      price: '',
      category: 'cascos',
      image: ''
    });
    setShowForm(false);
    loadProducts();
  };

  // Editar producto
  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price.toString(),
      category: product.category,
      image: product.image || ''
    });
    setShowForm(true);
  };

  // Eliminar producto
  const handleDelete = (id, name) => {
    if (confirm(`¿Eliminar el producto "${name}"?`)) {
      deleteProduct(id);
      alert('Producto eliminado');
      loadProducts();
    }
  };

  // Cancelar edición
  const handleCancel = () => {
    setShowForm(false);
    setEditingProduct(null);
    setFormData({
      name: '',
      price: '',
      category: 'cascos',
      image: ''
    });
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-4">🔧 Panel de Administración</h1>

      {/* Botón agregar producto */}
      {!showForm && (
        <button
          className="btn btn-success mb-4"
          onClick={() => setShowForm(true)}
        >
          + Agregar Nuevo Producto
        </button>
      )}

      {/* Formulario de producto */}
      {showForm && (
        <div className="card mb-4">
          <div className="card-body">
            <h3>{editingProduct ? 'Editar Producto' : 'Agregar Nuevo Producto'}</h3>
            <form onSubmit={handleSubmit}>
              {/* Nombre */}
              <div className="mb-3">
                <label className="form-label">Nombre del Producto</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Ej: Casco MTB Pro"
                  required
                />
              </div>

              {/* Precio */}
              <div className="mb-3">
                <label className="form-label">Precio</label>
                <input
                  type="number"
                  className="form-control"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder="Ej: 89990"
                  required
                />
              </div>

              {/* Categoría */}
              <div className="mb-3">
                <label className="form-label">Categoría</label>
                <select
                  className="form-select"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                >
                  <option value="cascos">Cascos</option>
                  <option value="pedales">Pedales</option>
                  <option value="cadenas">Cadenas</option>
                  <option value="frenos">Frenos</option>
                  <option value="neumaticos">Neumáticos</option>
                  <option value="mazas">Mazas/Bujes</option>
                  <option value="cambios">Cambios/Desviadores</option>
                  <option value="bielas">Bielas/Platos</option>
                  <option value="manillares">Manillares</option>
                  <option value="suspensiones">Suspensiones</option>
                  <option value="horquillas">Horquillas</option>
                </select>
              </div>

              {/* Imagen */}
              <div className="mb-3">
                <label className="form-label">Imagen del Producto (Opcional)</label>
                <input
                  type="file"
                  className="form-control"
                  accept="image/jpeg,image/png,image/gif"
                  onChange={handleImageChange}
                />
                <small className="text-muted">Formatos: JPG, PNG, GIF (máx. 5MB)</small>
                
                {/* Vista previa */}
                {formData.image && (
                  <div className="mt-2">
                    <img 
                      src={formData.image} 
                      alt="Vista previa" 
                      style={{ maxWidth: '200px', maxHeight: '200px' }}
                      className="img-thumbnail"
                    />
                  </div>
                )}
              </div>

              {/* Botones */}
              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-success">
                  {editingProduct ? 'Actualizar Producto' : 'Agregar Producto'}
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={handleCancel}
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Lista de productos */}
      <div className="card">
        <div className="card-body">
          <h3 className="mb-3">Productos ({products.length})</h3>
          
          {products.length === 0 ? (
            <p className="text-muted">No hay productos registrados</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Imagen</th>
                    <th>Nombre</th>
                    <th>Precio</th>
                    <th>Categoría</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(product => (
                    <tr key={product.id}>
                      <td>
                        {product.image ? (
                          <img 
                            src={product.image} 
                            alt={product.name}
                            style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                            className="rounded"
                          />
                        ) : (
                          <span style={{ fontSize: '2rem' }}>
                            {product.category === 'cascos' ? '🪖' : '🔧'}
                          </span>
                        )}
                      </td>
                      <td>{product.name}</td>
                      <td className="text-success fw-bold">
                        ${product.price.toLocaleString()}
                      </td>
                      <td>
                        <span className="badge bg-secondary">
                          {product.category}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-warning me-2"
                          onClick={() => handleEdit(product)}
                        >
                          ✏️ Editar
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(product.id, product.name)}
                        >
                          🗑️ Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Admin;