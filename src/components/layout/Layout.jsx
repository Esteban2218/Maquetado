// src/components/Layout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../header/Header';
import Footer from '../footer/Footer';

const Layout = () => (
  <div className="layout">
    <Header />
    <main className="content">
      <Outlet />
    </main>
    <Footer />
  </div>
);

export default Layout;
