// productService.js - Maneja los productos en localStorage

// Obtener todos los productos
export const getProducts = () => {
  const products = localStorage.getItem('products');
  
  if (products) {
    return JSON.parse(products);
  }
  
  // Si no hay productos, crear algunos por defecto
  const defaultProducts = [
    { 
      id: '1', 
      name: 'Casco MTB Pro', 
      price: 89990, 
      category: 'cascos',
      image: null
    },
    { 
      id: '2', 
      name: 'Pedales Shimano', 
      price: 129990, 
      category: 'pedales',
      image: null
    },
    { 
      id: '3', 
      name: 'Cadena SRAM', 
      price: 45990, 
      category: 'cadenas',
      image: null
    },
    { 
      id: '4', 
      name: 'Frenos Shimano XT', 
      price: 159990, 
      category: 'frenos',
      image: null
    }
  ];
  
  localStorage.setItem('products', JSON.stringify(defaultProducts));
  return defaultProducts;
};

// Guardar productos
export const saveProducts = (products) => {
  localStorage.setItem('products', JSON.stringify(products));
};

// Agregar nuevo producto
export const addProduct = (product) => {
  const products = getProducts();
  
  // Crear nuevo producto con ID único
  const newProduct = {
    id: Date.now().toString(),
    name: product.name,
    price: product.price,
    category: product.category,
    image: product.image || null
  };
  
  // Agregar a la lista
  products.push(newProduct);
  saveProducts(products);
  
  return newProduct;
};

// Actualizar producto existente
export const updateProduct = (id, updatedData) => {
  const products = getProducts();
  const index = products.findIndex(p => p.id === id);
  
  if (index !== -1) {
    products[index] = { ...products[index], ...updatedData };
    saveProducts(products);
    return products[index];
  }
  
  return null;
};

// Eliminar producto
export const deleteProduct = (id) => {
  const products = getProducts();
  const newProducts = products.filter(p => p.id !== id);
  saveProducts(newProducts);
  return true;
};

// Obtener producto por ID
export const getProductById = (id) => {
  const products = getProducts();
  return products.find(p => p.id === id);
};

// Filtrar productos por categoría
export const getProductsByCategory = (category) => {
  const products = getProducts();
  if (category === 'all') return products;
  return products.filter(p => p.category === category);
};