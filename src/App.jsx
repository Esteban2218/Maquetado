// src/App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Landing from './pages/Landing';
import Contacto from './pages/Contacto';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Questions from './components/Questions/Questions';
import Proforma from './components/Proforma/Proforma';
import Gallery from './components/Gallery/Gallery'
import Planes from './components/Planes/Planes'



function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<Layout />}>
          <Route index element={<Landing />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="login" element={<Login />} />
          <Route path="registro" element={<Register />} />
          <Route path="contacto" element={<Contacto />} />
          <Route path="questions" element={<Questions />} />
          <Route path="proforma" element={<Proforma/>}/>
          <Route path="gallery"element={<Gallery/>}/>
          <Route path='planes' element={<Planes/>}/>

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
