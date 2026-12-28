import React from 'react';
import DetailPage from './DetailPage.js';
import Rendering from './Rendering.js';
import Header from './Components/Header.js';
import Footer from './Components/Footer.js';
import './css/Footer.css';
import './css/Header.css';
import Product from './Components/Product';
import Popup from './Components/Popup';
import State from './Components/State';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

export default function App() {
  return (
    
    <BrowserRouter>
    <Header/>
      <Routes>
        <Route path="/" element={<Product />} />
        <Route path="/home" element={<Product />} />
        <Route path='/detail-page' element={<DetailPage />} />
          <Route path='/render' element={<Rendering />} />
          <Route path='/state' element={<State />} />
          <Route path='/pop' element={<Popup />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}
