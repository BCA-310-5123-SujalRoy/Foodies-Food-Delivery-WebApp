import React, { useState, useEffect } from 'react'
import { Route, Routes, useNavigate, useLocation } from 'react-router-dom';
import AddFood from './pages/AddFoods/AddFood';
import ListFood from './pages/ListFoods/ListFood';
import Orders from './pages/Orders/Orders';
import Issues from './pages/Issues/Issues';
import Sidebar from './components/Sidebar/Sidebar';
import Menubar from './components/MenuBar/Menubar';
import Dashboard from './pages/Dashboard/Dashboard';
import Login from './pages/Login/Login';
import { ToastContainer } from 'react-toastify';
import { globalAccessToken, setGlobalAccessToken } from './main';
import axios from 'axios';

const App = () => {

  const [sidebarVisible,setSidebarVisible] = useState(true);
  const [token, setToken] = useState(globalAccessToken || '');
  const navigate = useNavigate();
  const location = useLocation();

  const toggleSidebar = () => {
    setSidebarVisible(!sidebarVisible);
  }

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const res = await axios.post("http://localhost:8080/api/admin/refresh");
        if (res.status === 200 && res.data.token) {
          const restoredToken = res.data.token;
          setGlobalAccessToken(restoredToken);
          setToken(restoredToken);
        }
      } catch (err) {
        console.log("No active session found.");
      }
    };

    if (!token && !globalAccessToken) {
      restoreSession();
    }
  }, []);

  useEffect(() => {
    if (!token && location.pathname !== '/login') {
      navigate('/login');
    }
  }, [token, navigate, location]);

  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:8080/api/admin/logout");
    } catch(err) {
      console.error(err);
    }
    setGlobalAccessToken(null);
    setToken('');
    navigate('/login');
  };
   
  if (!token && !globalAccessToken) {
    return (
      <>
        <ToastContainer />
        <Routes>
          <Route path='/login' element={<Login setToken={(t) => {
            setGlobalAccessToken(t);
            setToken(t);
          }} />} />
          <Route path='*' element={<Login setToken={(t) => {
            setGlobalAccessToken(t);
            setToken(t);
          }} />} />
        </Routes>
      </>
    );
  }

  return (
    <div className="d-flex" id="wrapper">

      <Sidebar sidebarVisible={sidebarVisible}/>

      <div id="page-content-wrapper">

        <Menubar toggleSidebar={toggleSidebar} handleLogout={handleLogout} />
        <ToastContainer />

          <div className="container-fluid">
              <Routes>
                <Route path='/dashboard' element={<Dashboard/>}/>
                <Route path='/add' element={<AddFood/>}/>
                <Route path='/list' element={<ListFood/>}/>
                <Route path='/order' element={<Orders/>}/>
                <Route path='/issues' element={<Issues/>}/>
                <Route path='/' element={<Dashboard/>}/>
                <Route path='*' element={<Dashboard/>}/>
              </Routes>
          </div>
      </div>
  </div>
  )
}

export default App;