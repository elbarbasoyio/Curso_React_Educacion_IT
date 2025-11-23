import './App.css';

import { Index as Catalogo } from './componentes/CATALOGO/Index';
import { Index as Carrito } from './componentes/CARRITO/Index';
import { Index as Alta } from './componentes/ALTA/Index';

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Navbar } from './componentes/Navbar';

import { createContext, useState } from 'react';

import { MensajeModal } from './componentes/MensajeModal';
export const MensajeContext = createContext(null)

function App() {

  const [mensaje, setMensaje] = useState({ texto: '', tipo: '', timer: 0 })
  
  function borrarMensaje() {
    setMensaje({ texto: '', tipo: '', timer: 0 })
  }

  return (
    <div className="App">
      <MensajeContext.Provider value={{ setMensaje }} >
        <MensajeModal mensaje={mensaje} accionClose={borrarMensaje} />
        <BrowserRouter>
          <Navbar />

          <Routes>
            <Route path='catalogo' element={<Catalogo />} />
            <Route path='alta' element={<Alta />} />
            <Route path='carrito' element={<Carrito />} />
            <Route path='*' element={<Catalogo />} />
          </Routes>
        </BrowserRouter>
      </MensajeContext.Provider>
    </div>
  );
}

export default App;
