import { useEffect, useContext } from 'react'
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { ShopContext } from './context/ShopContext.jsx'
import Navbar from './components/Navbar.jsx' 
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Collection from './pages/Collection.jsx'
import Product from './pages/Product.jsx'
import Cart from './pages/Cart.jsx'
import Login from './pages/Login.jsx'
import PlaceOrder from './pages/PlaceOrder.jsx'
import Orders from './pages/Orders.jsx'
import Contact from './pages/Contact.jsx'
import Verify from './pages/Verify.jsx'
import Admin from './pages/Admin.jsx'
import LoginGateway from './components/LoginGateway.jsx'
import Footer from './components/Footer.jsx'
import SearchBar from './context/SearchBar.jsx'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const App = () => {
  const { token, adminToken } = useContext(ShopContext);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (adminToken && pathname !== '/admin') {
      navigate('/admin');
    } else if (token && (pathname === '/login' || pathname === '/admin')) {
      navigate('/');
    }
  }, [token, adminToken, pathname, navigate]);

  if (!token && !adminToken) {
    return (
      <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">
        <ToastContainer />
        <LoginGateway />
      </div>
    );
  }

  if (adminToken) {
    return (
      <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">
        <ToastContainer />
        <Routes>
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Admin />} />
        </Routes>
      </div>
    );
  }

  return (
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
      <ToastContainer />
      <Navbar />
      <SearchBar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/collection' element={<Collection />} />
        <Route path='/product/:productId' element={<Product />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/login' element={<Login />} />
        <Route path='/place-order' element={<PlaceOrder />} />
        <Route path='/orders' element={<Orders />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/verify' element={<Verify />} />
        <Route path='/admin' element={<Admin />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App