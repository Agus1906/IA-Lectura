import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { Container, Navbar, Nav } from 'react-bootstrap'
import Home from './pages/Home'
import Lectura from './pages/Lectura'
import Reportes from './pages/Reportes'
import Alumnos from './pages/Alumnos'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function App() {
  return (
    <BrowserRouter>
      {/* 🔹 Barra de navegación superior */}
      <Navbar bg="light" expand="md" className="mb-3 border-bottom shadow-sm">
        <Container>
          <Navbar.Brand as={Link} to="/">Lectura IA</Navbar.Brand>
          <Navbar.Toggle aria-controls="main-navbar" />
          <Navbar.Collapse id="main-navbar">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/alumnos">🧍‍♂️ Alumnos</Nav.Link>
              <Nav.Link as={Link} to="/lectura">📖 Nueva Lectura</Nav.Link>
              <Nav.Link as={Link} to="/reportes">📊 Reportes</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* 🔹 Contenedor principal */}
      <Container className="pb-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/alumnos" element={<Alumnos />} />
          <Route path="/lectura" element={<Lectura />} />
          <Route path="/reportes" element={<Reportes />} />
        </Routes>
      </Container>

      {/* 🔹 Toastify (notificaciones) */}
      <ToastContainer position="top-right" autoClose={3000} newestOnTop closeOnClick pauseOnHover />
    </BrowserRouter>
  )
}

export default App
