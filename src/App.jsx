import Header from './components/Header.jsx'
import Inicio from './components/pages/Inicio.jsx'
import Entrenamientos from './components/pages/Entrenamientos'
import DetalleEntrenamiento from './components/pages/DetalleEntrenamiento'
import { Routes, Route } from 'react-router-dom'
import './App.css'

function App() {
  return (
  <>
    <Header />
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/entrenamientos" element={<Entrenamientos />} />
      <Route path="/entrenamientos/:id" element={<DetalleEntrenamiento />} />
    </Routes>
  </>
  )
}

export default App
