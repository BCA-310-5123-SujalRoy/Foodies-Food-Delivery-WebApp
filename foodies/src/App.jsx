import React from 'react';
import Menubar from './components/Menubar/Menubar';
import { ToastContainer } from 'react-toastify';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import ContactUs from './pages/Contact Us/ContactUs';
import ExploreFood from './pages/ExploreFood/ExploreFood';
import FoodDetails from './pages/FoodDetails/FoodDetails';
import Cart from './pages/Cart/Cart';
import PlaceOrder from './pages/PlaceOrder/PlaceOrder';
import Login from './components/Login/Login';
import Register from './components/Register/Register';
import MyOrders from './pages/MyOrders/MyOrders';
import MyIssues from './pages/MyIssues/MyIssues';
import { useContext } from 'react';
import { StoreContext } from './context/StoreContext';



export const App = () => {
  const {token}=useContext(StoreContext)
  return (
    <div>
      <Menubar />
      <ToastContainer />
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/contact' element={<ContactUs/>}/>
        <Route path='/explore' element={<ExploreFood/>}/>
        <Route path='/food/:id' element={<FoodDetails />}/>
        <Route path='/cart' element={<Cart />}/>
        <Route path='/order' element={token ? <PlaceOrder /> : <Login/>}/>
        <Route path='/login' element={token ? <Home/> : <Login />} />
        <Route path='/register' element= {token ? <Home /> : <Register />} />
        <Route path='/myorders' element= {token ? <MyOrders /> : <Login />} />
        <Route path='/myissues' element= {token ? <MyIssues /> : <Login />} />
      </Routes>
    </div>
  )
}

export default App;