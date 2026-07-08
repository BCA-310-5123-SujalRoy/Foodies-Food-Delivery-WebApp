import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import 'bootstrap-icons/font/bootstrap-icons.css'
import { BrowserRouter } from 'react-router-dom';
import { StoreContextProvider } from './context/StoreContext.jsx'
import axios from 'axios';

export let globalAccessToken = null;
export const setGlobalAccessToken = (token) => {
  globalAccessToken = token;
};

axios.defaults.withCredentials = true;

axios.interceptors.request.use(config => {
  if (globalAccessToken) {
    config.headers.Authorization = `Bearer ${globalAccessToken}`;
  }
  return config;
});

axios.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response && (error.response.status === 401 || error.response.status === 403) && !originalRequest._retry) {
      if (originalRequest.url.includes('/api/refresh')) {
        return Promise.reject(error);
      }
      
      originalRequest._retry = true;
      try {
        const res = await axios.post("http://localhost:8080/api/refresh");
        if (res.status === 200) {
          const newToken = res.data.token;
          setGlobalAccessToken(newToken);
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          // We can't directly trigger a React state change here from outside components easily without event listeners, 
          // but StoreContext will use the global variable where needed, or we just rely on Axios for future requests.
          return axios(originalRequest);
        }
      } catch (refreshError) {
        setGlobalAccessToken(null);
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <StoreContextProvider>
      <App />
    </StoreContextProvider>
  </BrowserRouter>
)
 