import { Routes, Route, BrowserRouter } from "react-router-dom"
import { ToastContainer } from 'react-toastify';
import { useEffect } from 'react';

import PrivateRoute from './PrivateRoutes/PrivateRoute';

import Home from "./Pages/Home/main"
import Auth from "./Pages/Authenticate/main"
import Dashboard from "./Pages/Dashboard/main";
import NotFound from "./Pages/NotFound/main";

import './App.css'

function App() {
  // Initialize theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route exact path="/authenticate" element={<Auth />} />
        <Route element={<PrivateRoute/>}>
          <Route exact path="/dashboard" element={<Dashboard />} />
        </Route>
        <Route exact path="*" element={<NotFound />} />
      </Routes>
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss={false}
        draggable
        pauseOnHover
        theme="dark"
      />
    </BrowserRouter>
  )
}

export default App
