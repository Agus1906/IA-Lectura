import React from 'react'
import { Card, Button, Container, Row, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="home-wrapper">
      <Container fluid className="text-center px-0">
        {/* Título y descripción */}
        <div className="mb-5">
          <h1 className="fw-bold display-5">
            Bienvenido a <span className="text-gradient">Lectura IA</span>
          </h1>
          <p className="text-muted fs-5">
            Analizá las lecturas de tus alumnos con inteligencia artificial 🤖📚
          </p>
        </div>

        {/* Tarjetas de navegación */}
        <Row className="g-4 justify-content-center mx-0">
          <Col xs={12} md={4}>
            <Card className="p-4 h-100 shadow-sm text-center border-0 hover-card">
              <Card.Body>
                <h5>👩‍🏫 Gestionar alumnos</h5>
                <p className="text-muted">Crear, editar y eliminar alumnos.</p>
                <Button as={Link as any} to="/alumnos" variant="primary">
                  Ir a Alumnos
                </Button>
              </Card.Body>
            </Card>
          </Col>

          <Col xs={12} md={4}>
            <Card className="p-4 h-100 shadow-sm text-center border-0 hover-card">
              <Card.Body>
                <h5>📖 Nueva lectura</h5>
                <p className="text-muted">Generá un cuento y grabá la lectura.</p>
                <Button as={Link as any} to="/lectura" variant="success">
                  Ir a Lectura
                </Button>
              </Card.Body>
            </Card>
          </Col>

          <Col xs={12} md={4}>
            <Card className="p-4 h-100 shadow-sm text-center border-0 hover-card">
              <Card.Body>
                <h5>📊 Reportes</h5>
                <p className="text-muted">Consultá los reportes de lecturas anteriores.</p>
                <Button as={Link as any} to="/reportes" variant="secondary">
                  Ver Reportes
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  )
}
