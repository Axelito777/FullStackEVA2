// App.jsx
import Products from './pages/Products';
import Cart from './pages/Cart';
import Admin from './pages/Admin';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Auth from './pages/Auth';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/productos" element={<Products />} />
        <Route path="/ofertas" element={<h1 className="text-center mt-5 text-white">Contacto - En desarrollo</h1>} />
        <Route path="/carrito" element={<Cart />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;