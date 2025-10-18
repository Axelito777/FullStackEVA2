// authService.js - Maneja el login y registro de usuarios

// Obtener usuario actual que inició sesión
export const getCurrentUser = () => {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
};

// Guardar usuario cuando inicia sesión
export const login = (email, password) => {
  // Obtener todos los usuarios registrados
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  
  // Buscar si existe el usuario
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    // Guardar como usuario actual
    localStorage.setItem('currentUser', JSON.stringify(user));
    return { success: true, user };
  }
  
  return { success: false, message: 'Email o contraseña incorrectos' };
};

// Registrar nuevo usuario
export const register = (name, email, password) => {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  
  // Verificar si el email ya existe
  if (users.find(u => u.email === email)) {
    return { success: false, message: 'El email ya está registrado' };
  }
  
  // Crear nuevo usuario
  const newUser = {
    id: Date.now().toString(),
    name,
    email,
    password,
    isAdmin: false
  };
  
  // Agregar a la lista
  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));
  
  return { success: true, user: newUser };
};

// Cerrar sesión
export const logout = () => {
  localStorage.removeItem('currentUser');
};

// Verificar si es administrador
export const isAdmin = () => {
  const user = getCurrentUser();
  return user && user.isAdmin === true;
};
// Crear usuario admin por defecto (solo para desarrollo)
export const createDefaultAdmin = () => {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  
  // Verificar si ya existe un admin
  const adminExists = users.find(u => u.email === 'admin@mtb.com');
  
  if (!adminExists) {
    const admin = {
      id: 'admin-1',
      name: 'Administrador',
      email: 'admin@mtb.com',
      password: 'admin123',
      isAdmin: true
    };
    users.push(admin);
    localStorage.setItem('users', JSON.stringify(users));
    console.log('Usuario admin creado: admin@mtb.com / admin123');
  }
};