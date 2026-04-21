import './App.css';
import { Routes, Route, BrowserRouter } from "react-router-dom"; // ✅ import Routes and Route
import Header from './Component/Header/Header';
import Home from "./Pages/Home";
import About from "./Pages/About";
import Collection from "./Pages/Collection";
import Contact from "./Pages/Contact";
import End from './Component/Header/End';
import Cart from './Pages/Cart';
import Search from './Pages/Search';
import SignupLogin from './Pages/SignupLogin';
import Delivery from './Pages/Delivery';
import { ShopContextProvider } from './Component/Context/ShopContext';
import Product from './Pages/Product';
import {ToastContainer} from "react-toastify"
import CartProvider from './Component/Context/CartContext';
import Profile from './Pages/Profile'
import Orders from './Pages/Orders';

function App() {
  return (
    <>
    <ShopContextProvider>
    <CartProvider>
    <BrowserRouter>
      <Header />
      <ToastContainer/>
      
      <Routes>
        <Route path="/" element={<Home />} ></Route>
        <Route path="/collection" element={<Collection />}> </Route>
        <Route path="/about" element={<About />} ></Route>
        <Route path="/contact" element={<Contact />} ></Route>
        <Route path='/orders' element={<Orders/>}></Route>
        <Route path="/delivery" element={<Delivery />}></Route>
        <Route path="/login" element={<SignupLogin/>}></Route>
        <Route path="/product/:id" element={<Product/>}></Route>
        <Route path="/cart" element={<Cart/>}></Route>
        <Route path='/profile' element={<Profile/>}></Route>
        <Route path='/search' element={<Search/>}></Route>


      </Routes>
      <End />
      </BrowserRouter>
      </CartProvider>
      </ShopContextProvider>
    </>
  );
}

export default App;
